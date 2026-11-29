import { createHash, randomBytes } from 'node:crypto'
import { afterEach, expect, it, vi } from 'vitest'
import lecturer from '../api/lecturer.mjs'

const origin = 'https://nethma-janson-teaching-portfolio.vercel.app'
const path = 'feedback/example.pdf'
const thumbnail = 'feedback/example.webp'
const key = randomBytes(32).toString('base64url')
const digest = createHash('sha256').update(key).digest('hex')
const makeGrants = () => ({
  'lecturer-a': {
    sha256: digest,
    expiresAt: new Date(Date.now() + 3600000).toISOString(),
    evidence: { [path]: thumbnail },
  },
})

function configure(grants = makeGrants()) {
  vi.stubEnv('LECTURER_SESSION_SECRET', randomBytes(32).toString('base64url'))
  vi.stubEnv('LECTURER_GRANTS', JSON.stringify(grants))
  vi.stubEnv('LECTURER_BLOB_ORIGIN', 'https://test.private.blob.vercel-storage.com')
  vi.stubEnv('LECTURER_BLOB_TOKEN', 'test-storage-credential')
}

function request(query, options, host = origin) {
  return lecturer.fetch(new Request(host + '/api/lecturer?' + query, options))
}

function login(fields = { id: 'lecturer-a', key }, from = origin) {
  return request('action=login', {
    method: 'POST',
    headers: { Origin: from },
    body: new URLSearchParams(fields),
  })
}

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

it('fails closed without configuration and hides direct files from anonymous requests', async () => {
  vi.stubEnv('LECTURER_GRANTS', undefined)
  const storage = vi.fn()
  vi.stubGlobal('fetch', storage)
  expect(await (await request('action=status')).json()).toEqual({ files: {} })
  expect((await request('action=login')).status).toBe(503)
  expect((await request('file=' + path)).status).toBe(404)
  configure()
  expect(await (await request('action=status')).json()).toEqual({ files: {} })
  expect((await request('file=' + path, { method: 'HEAD' })).status).toBe(404)
  expect((await login(undefined, 'https://other.test')).status).toBe(403)
  expect((await login({ id: 'lecturer-a', key: 'wrong' })).status).toBe(401)
  expect(storage).not.toHaveBeenCalled()
})

it('authorizes only exact files and approved thumbnails and streams a private range', async () => {
  configure()
  const storage = vi.fn(async () => new Response('PDF-', {
    status: 206, headers: { 'Content-Range': 'bytes 1-4/20', 'Content-Length': '4' },
  }))
  vi.stubGlobal('fetch', storage)
  const signedIn = await login()
  expect(signedIn.status).toBe(303)
  const cookie = signedIn.headers.get('set-cookie')
  expect(cookie).toMatch(/Secure; HttpOnly; SameSite=Strict/)
  const credentials = cookie.split(';')[0]
  const headers = { Cookie: credentials }
  expect(await (await request('action=status', { headers })).json()).toEqual({ files: { [path]: thumbnail } })
  expect((await request('file=feedback/not-approved.pdf', { headers })).status).toBe(404)
  expect((await request('file=feedback/../example.pdf', { headers })).status).toBe(404)
  expect((await request('file=' + path, { headers: { Cookie: credentials + '0' } })).status).toBe(404)
  expect((await request('file=' + path, { headers }, 'https://preview.vercel.app')).status).toBe(404)
  expect(storage).not.toHaveBeenCalled()

  const file = await request('file=' + path, { headers: { ...headers, Range: 'bytes=1-4' } })
  expect(file.status).toBe(206)
  expect(file.headers.get('content-type')).toBe('application/pdf')
  expect(file.headers.get('content-range')).toBe('bytes 1-4/20')
  expect(file.headers.get('cache-control')).toContain('no-store')
  expect(await file.text()).toBe('PDF-')
  expect(storage).toHaveBeenCalledWith(
    'https://test.private.blob.vercel-storage.com/lecturer-evidence/' + path,
    expect.objectContaining({ headers: expect.objectContaining({ Range: 'bytes=1-4' }), redirect: 'manual' }),
  )

  storage.mockResolvedValueOnce(new Response(null, { headers: { 'Content-Length': '20' } }))
  const head = await request('file=' + thumbnail, { method: 'HEAD', headers })
  expect(head.status).toBe(200)
  expect(head.headers.get('content-type')).toBe('image/webp')
  expect(await head.text()).toBe('')

  vi.stubEnv('LECTURER_GRANTS', '{}')
  expect((await request('file=' + path, { headers })).status).toBe(404)
})

it('rejects expired grants and clears the same scoped cookie on sign out', async () => {
  const grants = makeGrants()
  grants['lecturer-a'].expiresAt = new Date(Date.now() - 3600000).toISOString()
  configure(grants)
  expect((await login()).status).toBe(401)
  const logout = await request('action=logout', { method: 'POST', headers: { Origin: origin } })
  expect(logout.status).toBe(303)
  expect(logout.headers.get('set-cookie')).toMatch(/Path=\/api\/lecturer.*Max-Age=0/)
})
