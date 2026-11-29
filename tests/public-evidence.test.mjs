import { statSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it, vi } from 'vitest'
import { publicEvidence } from '../src/publicEvidence'
import { buildResourceMedia } from '../src/resourceMedia'

it('provides every cleared source and thumbnail as a static file without a lecturer grant', () => {
  vi.stubEnv('DEV', false)
  try {
    const entries = Object.values(buildResourceMedia()).flat()
    const sources = new Set(entries.map(entry => entry.localPath))
    expect(sources).toEqual(publicEvidence)

    for (const entry of entries) {
      for (const path of [entry.localPath, entry.thumbnail].filter(Boolean)) {
        expect(path).toMatch(/^\/media\/evidence\//)
        expect(statSync(resolve('public', '.' + path)).isFile(), path).toBe(true)
      }
    }
  } finally {
    vi.unstubAllEnvs()
  }
})
