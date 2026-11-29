import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

const endpoint = '/api/lecturer'
const cookieName = '__Secure-portfolio-lecturer'
const cookieAttributes = 'Path=/api/lecturer; Secure; HttpOnly; SameSite=Strict'
const sessionSeconds = 4 * 60 * 60
const siteOrigin = 'https://nethma-janson-teaching-portfolio.vercel.app'
const accountId = /^[a-z0-9-]{1,64}$/
const accessKey = /^[A-Za-z0-9_-]{43}$/
const evidencePath = /^(?:[a-z0-9-]+\/)+[a-z0-9-]+\.(?:jpg|webp|mp4|pdf|pptx)$/
const thumbnailPath = /^(?:[a-z0-9-]+\/)+[a-z0-9-]+\.(?:jpg|webp)$/
const types = {
  jpg: 'image/jpeg', webp: 'image/webp', mp4: 'video/mp4', pdf: 'application/pdf',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
}
const privateHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
  'Cross-Origin-Resource-Policy': 'same-origin',
}

function response(body, status = 200, headers = {}) {
  return new Response(body, { status, headers: { ...privateHeaders, ...headers } })
}

function configuration() {
  const { LECTURER_SESSION_SECRET: secret, LECTURER_GRANTS: grants,
    LECTURER_BLOB_ORIGIN: origin, LECTURER_BLOB_TOKEN: token } = process.env
  if (!secret || !accessKey.test(secret) || !grants || !token ||
      !/^https:\/\/[a-z0-9-]+\.private\.blob\.vercel-storage\.com$/.test(origin ?? '')) return null
  try {
    const data = JSON.parse(grants)
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null
    const accounts = new Map()
    for (const [id, value] of Object.entries(data)) {
      if (!accountId.test(id) || !value || !/^[a-f0-9]{64}$/.test(value.sha256 ?? '') ||
          !value.evidence || typeof value.evidence !== 'object' || Array.isArray(value.evidence)) return null
      const expiry = Math.floor(Date.parse(value.expiresAt) / 1000)
      if (!Number.isFinite(expiry)) return null
      const evidence = new Map()
      for (const [file, thumb] of Object.entries(value.evidence)) {
        if (!evidencePath.test(file) || (thumb !== null && (typeof thumb !== 'string' || !thumbnailPath.test(thumb)))) return null
        evidence.set(file, thumb)
      }
      accounts.set(id, { digest: value.sha256, expiry, evidence })
    }
    return { secret, origin, token, accounts }
  } catch {
    return null
  }
}

function proof(config, id, expires, account) {
  return createHmac('sha256', config.secret).update([id, expires, account.digest].join('.')).digest('hex')
}

function sameDigest(left, right) {
  return left.length === right.length && timingSafeEqual(Buffer.from(left), Buffer.from(right))
}

function session(request, config, now) {
  const cookie = request.headers.get('cookie')?.split(/;\s*/).find(part => part.startsWith(cookieName + '='))
  const fields = cookie?.slice(cookieName.length + 1).match(/^([a-z0-9-]{1,64})\.(\d{1,12})\.([a-f0-9]{64})$/)
  if (!fields) return null
  const [, id, expires, signature] = fields
  const account = config.accounts.get(id)
  return account && Number(expires) > now && account.expiry > now &&
    sameDigest(signature, proof(config, id, expires, account)) ? account : null
}

function loginPage(signedIn) {
  const form = signedIn
    ? '<p><a href="/">Open the portfolio</a></p><form method="post" action="/api/lecturer?action=logout"><button>Sign out</button></form>'
    : '<form method="post" action="/api/lecturer?action=login"><p><label>Lecturer ID <input name="id" autocomplete="username" maxlength="64" required></label></p><p><label>Access key <input name="key" type="password" autocomplete="current-password" maxlength="43" required></label></p><button>Sign in</button></form>'
  return response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lecturer access</title><main><h1>Lecturer access</h1>' + form + '</main></html>', 200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Security-Policy': "default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
  })
}

async function signIn(request, config, now) {
  if (!/^application\/x-www-form-urlencoded(?:;|$)/i.test(request.headers.get('content-type') ?? '') ||
      Number(request.headers.get('content-length')) > 512) return response('Invalid request', 400)
  const reader = request.body?.getReader()
  if (!reader) return response('Invalid request', 400)
  const chunks = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > 512) {
      await reader.cancel()
      return response('Invalid request', 400)
    }
    chunks.push(value)
  }
  const fields = new URLSearchParams(Buffer.concat(chunks).toString('utf8'))
  const id = fields.get('id') ?? ''
  const key = fields.get('key') ?? ''
  const account = config.accounts.get(id)
  const digest = createHash('sha256').update(key).digest('hex')
  const valid = sameDigest(digest, account?.digest ?? '0'.repeat(64))
  if (!accountId.test(id) || !accessKey.test(key) || !valid || !account || account.expiry <= now) {
    return response('Sign-in failed', 401)
  }
  const expiry = Math.min(now + sessionSeconds, account.expiry)
  const signed = [id, expiry, proof(config, id, expiry, account)].join('.')
  return response(null, 303, {
    Location: '/',
    'Set-Cookie': cookieName + '=' + signed + '; ' + cookieAttributes + '; Max-Age=' + (expiry - now),
  })
}

async function serveFile(request, file, config, account) {
  if (!account || !file || !evidencePath.test(file) ||
      (!account.evidence.has(file) && ![...account.evidence.values()].includes(file))) return response(null, 404)
  const headers = { Authorization: 'Bearer ' + config.token, 'Accept-Encoding': 'identity' }
  const range = request.headers.get('range')
  if (range && request.method === 'GET') {
    if (!/^bytes=(?:\d{1,15}-\d{0,15}|-\d{1,15})$/.test(range)) return response(null, 416)
    headers.Range = range
  }

  try {
    const blob = await fetch(config.origin + '/lecturer-evidence/' + file, {
      method: request.method, headers, redirect: 'manual', signal: request.signal,
    })
    if (![200, 206, 416].includes(blob.status)) {
      await blob.body?.cancel()
      return response(null, blob.status === 404 ? 404 : 502)
    }

    const fileHeaders = {
      'Content-Type': types[file.split('.').at(-1)],
      'Content-Disposition': 'inline; filename="' + file.split('/').at(-1) + '"',
      'Accept-Ranges': 'bytes',
    }
    const contentRange = blob.headers.get('content-range')
    if (contentRange) fileHeaders['Content-Range'] = contentRange
    const length = blob.headers.get('content-length')
    const encoding = blob.headers.get('content-encoding')
    if (blob.status !== 416 && length && (!encoding || encoding === 'identity')) {
      fileHeaders['Content-Length'] = length
    }
    if (blob.status === 416 || request.method === 'HEAD') {
      await blob.body?.cancel()
      return response(null, blob.status, fileHeaders)
    }
    return response(blob.body, blob.status, fileHeaders)
  } catch {
    return response(null, 502)
  }
}

export default {
  async fetch(request) {
    const url = new URL(request.url)
    if (url.origin !== siteOrigin) return response(null, 404)
    const action = url.searchParams.get('action')
    const file = url.searchParams.get('file')
    const now = Math.floor(Date.now() / 1000)
    const config = configuration()
    const account = config && session(request, config, now)
    if (request.method === 'GET' && action === 'status') {
      return response(JSON.stringify({ files: account ? Object.fromEntries(account.evidence) : {} }), 200, {
        'Content-Type': 'application/json',
      })
    }
    if (request.method === 'GET' && action === 'login') {
      return config ? loginPage(Boolean(account)) : response('Lecturer access is not configured.', 503)
    }
    if (request.method === 'POST' && (action === 'login' || action === 'logout')) {
      if (request.headers.get('origin') !== siteOrigin) return response(null, 403)
      if (action === 'logout') return response(null, 303, {
        Location: '/', 'Set-Cookie': cookieName + '=; ' + cookieAttributes + '; Max-Age=0',
      })
      return config ? signIn(request, config, now) : response(null, 503)
    }
    if (request.method === 'GET' || request.method === 'HEAD') return serveFile(request, file, config, account)
    return response(null, 405, { Allow: 'GET, HEAD, POST' })
  },
}
