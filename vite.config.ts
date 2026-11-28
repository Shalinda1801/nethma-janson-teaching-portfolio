import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createReadStream, statSync } from 'node:fs'
import { extname, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

function localEvidence(): Plugin {
  const types: Record<string, string> = {
    '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.pdf': 'application/pdf',
    '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  }
  return {
    name: 'local-evidence',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/media/review', (request, response) => {
        const path = request.url?.split('?')[0] ?? ''
        const local = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(request.socket.remoteAddress ?? '')
        const type = types[extname(path)]
        const valid = /^(?:\/[a-z0-9-]+)+\.[a-z0-9]+$/.test(path)
        const file = resolve(server.config.root, 'reference-materials/evidence-review', '.' + path)
        const stat = local && type && valid && ['GET', 'HEAD'].includes(request.method ?? '')
          ? statSync(file, { throwIfNoEntry: false }) : undefined
        if (!stat?.isFile()) { response.writeHead(404).end(); return }

        const size = stat.size
        const range = request.headers.range?.match(/^bytes=(\d*)-(\d*)$/)
        const start = range ? range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2])) : 0
        const end = range?.[1] && range[2] ? Math.min(size - 1, Number(range[2])) : size - 1
        if (start > end || start >= size || (request.headers.range && (!range || (!range[1] && !range[2])))) {
          response.writeHead(416, { 'Content-Range': 'bytes */' + size }).end()
          return
        }
        response.setHeader('Content-Type', type)
        response.setHeader('Accept-Ranges', 'bytes')
        response.setHeader('Cache-Control', 'no-store')
        response.setHeader('Content-Length', end - start + 1)
        if (range) response.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size)
        response.writeHead(range ? 206 : 200)
        if (request.method === 'HEAD') response.end()
        else {
          const stream = createReadStream(file, { start, end })
          response.on('close', () => stream.destroy())
          stream.on('error', () => response.destroy())
          stream.pipe(response)
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localEvidence()],
  server: {
    host: '127.0.0.1',
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/reference-materials/**', '**/resource/**', '**/resource.zip'] },
  },
  resolve: { dedupe: ['react', 'react-dom', 'three'] },
})
