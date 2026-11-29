import { expect, it, vi } from 'vitest'

it('keeps restricted evidence out of production and includes redacted derivatives', async () => {
  vi.stubEnv('DEV', false)
  try {
    const { buildResourceMedia, resourceMedia } = await import('./resourceMedia')
    const items = Object.values(resourceMedia).flat()
    expect(items.every(item => item.localPath?.startsWith('/media/evidence/'))).toBe(true)
    expect(resourceMedia['classroom-teaching-videos']).toHaveLength(0)
    expect(resourceMedia['self-assessment']).toHaveLength(0)
    expect(resourceMedia['geometry-textbook-analysis']).toHaveLength(2)
    expect(resourceMedia.cv).toHaveLength(1)
    const path = 'photos/img-6389.mp4'
    const granted = buildResourceMedia({ [path]: 'photos/img-6389.webp' })
    expect(granted['classroom-progression'].at(-1)).toMatchObject({
      id: '/media/review/' + path,
      localPath: '/api/lecturer?file=' + path,
      thumbnail: '/api/lecturer?file=photos/img-6389.webp',
      title: 'Whole-class instruction during school teaching practice',
    })
    expect(granted['self-assessment']).toHaveLength(0)

    vi.stubEnv('DEV', true)
    const development = buildResourceMedia()
    const restrictedFiles = Object.values(development).flat()
      .map(item => item.localPath)
      .filter((source): source is string => Boolean(source?.startsWith('/media/review/')))
    const allGrants = Object.fromEntries(restrictedFiles.map(source => [source.slice('/media/review/'.length), null]))
    expect(Object.keys(allGrants)).toHaveLength(26)

    vi.stubEnv('DEV', false)
    const configured = buildResourceMedia(allGrants)
    const groups = (registry: typeof resourceMedia) => Object.entries(registry).map(([key, items]) => [
      key, items.map(({ id, title, caption, kind }) => ({ id, title, caption, kind })),
    ])
    expect(groups(configured)).toEqual(groups(development))
  } finally {
    vi.unstubAllEnvs()
  }
})
