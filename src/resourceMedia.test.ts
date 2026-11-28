import { expect, it, vi } from 'vitest'

it('keeps restricted evidence out of production and includes redacted derivatives', async () => {
  vi.stubEnv('DEV', false)
  try {
    const { resourceMedia } = await import('./resourceMedia')
    const items = Object.values(resourceMedia).flat()
    expect(items.every(item => item.localPath?.startsWith('/media/evidence/'))).toBe(true)
    expect(resourceMedia['classroom-teaching-videos']).toHaveLength(0)
    expect(resourceMedia['self-assessment']).toHaveLength(0)
    expect(resourceMedia['geometry-textbook-analysis']).toHaveLength(2)
    expect(resourceMedia.cv).toHaveLength(1)
  } finally {
    vi.unstubAllEnvs()
  }
})
