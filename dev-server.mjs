// Zero-dependency local server: serves public/ and routes /api/muse-ideas to the
// Vercel function, so the Muse integration can be tried without `vercel dev`.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { POST as museIdeas } from './api/muse-ideas.js'

const root = join(import.meta.dirname, 'public')
const port = Number(process.env.PORT) || 3000
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.json': 'application/json' }

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  if (url.pathname === '/api/muse-ideas') {
    if (req.method !== 'POST') return res.writeHead(405).end()
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    const response = await museIdeas(new Request(url, { method: 'POST', headers: req.headers, body: Buffer.concat(chunks) }))
    res.writeHead(response.status, Object.fromEntries(response.headers))
    return res.end(await response.text())
  }
  const path = normalize(join(root, url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname)))
  if (!path.startsWith(root)) return res.writeHead(403).end()
  try {
    const file = await readFile(path)
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(file)
  } catch {
    res.writeHead(404).end('Not found')
  }
}).listen(port, () => console.log(`Giftkeeper running at http://localhost:${port}`))
