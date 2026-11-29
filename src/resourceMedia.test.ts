import { expect, it, vi } from 'vitest'

it('serves all cleared and redacted public evidence in production matching development', async () => {
  vi.stubEnv('DEV', false)
  try {
    const { buildResourceMedia, resourceMedia } = await import('./resourceMedia')
    const items = Object.values(resourceMedia).flat()
    expect(items.every(item => item.localPath?.startsWith('/media/evidence/'))).toBe(true)
    expect(resourceMedia['classroom-teaching-videos']).toHaveLength(2)
    expect(resourceMedia['self-assessment']).toHaveLength(1)
    expect(resourceMedia['end-of-internship']).toHaveLength(5)
    expect(resourceMedia['mentor-feedback']).toHaveLength(1)
    expect(resourceMedia['mentor-master-teacher-feedback']).toHaveLength(2)
    expect(resourceMedia['peer-evaluation']).toHaveLength(1)
    expect(resourceMedia['geometry-textbook-analysis']).toHaveLength(2)
    expect(resourceMedia.cv).toHaveLength(1)
    expect(resourceMedia['classroom-progression'].at(-1)).toMatchObject({
      localPath: '/media/evidence/photos/img-6389.mp4',
      title: 'Whole-class instruction during school teaching practice',
    })

    vi.stubEnv('DEV', true)
    const development = buildResourceMedia()
    const restrictedFiles = Object.values(development).flat()
      .map(item => item.localPath)
      .filter((source): source is string => Boolean(source?.startsWith('/media/review/')))
    expect(restrictedFiles).toHaveLength(0)

    const groups = (registry: typeof resourceMedia) => Object.entries(registry).map(([key, items]) => [
      key, items.map(({ id, title, caption, kind }) => ({ id, title, caption, kind })),
    ])
    expect(groups(resourceMedia)).toEqual(groups(development))
  } finally {
    vi.unstubAllEnvs()
  }
})
