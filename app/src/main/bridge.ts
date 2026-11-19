// The "bridge": while Oblivion is open, it listens on your own Mac (port 4770)
// for the Figma plugin. Only this computer can reach it.
import http from 'http'
import { app } from 'electron'
import { fromFigma, type DesignSystem, type FigmaRegisterPayload } from '@oblivion/shared'
import { getSystem, saveSystem } from './store'

export const BRIDGE_PORT = 4770
const MAX_SIZE = 50 * 1024 * 1024 // 50 MB is plenty for even a very large design system
let listening = false

export function bridgeStatus() {
  return { listening, port: BRIDGE_PORT }
}

export function startBridge(onRegistered: (ds: DesignSystem) => void): void {
  const server = http.createServer((req, res) => {
    // The plugin runs inside Figma, so we must allow it to talk to us.
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    const send = (code: number, body: unknown) => {
      if (res.headersSent) return
      res.writeHead(code, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(body))
    }

    if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return }

    if (req.method === 'GET' && req.url === '/health') {
      send(200, { app: 'oblivion', version: app.getVersion() })
      return
    }

    if (req.method === 'POST' && req.url === '/register') {
      const chunks: Buffer[] = []
      let size = 0
      req.on('data', (chunk: Buffer) => {
        size += chunk.length
        if (size > MAX_SIZE) { send(413, { error: 'This file is too large to register.' }); req.destroy(); return }
        chunks.push(chunk)
      })
      req.on('end', () => {
        try {
          const payload = JSON.parse(Buffer.concat(chunks).toString('utf8')) as FigmaRegisterPayload
          const draft = fromFigma(payload)
          const ds = saveSystem(fromFigma(payload, getSystem(draft.id)))
          onRegistered(ds)
          send(200, {
            ok: true,
            id: ds.id,
            name: ds.name,
            tokens: ds.collections.reduce((n, c) => n + c.tokens.length, 0),
            components: ds.components.length
          })
        } catch (e) {
          send(400, { error: e instanceof Error ? e.message : String(e) })
        }
      })
      return
    }

    send(404, { error: 'Not found' })
  })

  server.on('error', (e: NodeJS.ErrnoException) => {
    listening = false
    console.error('[bridge]', e.code === 'EADDRINUSE' ? `Port ${BRIDGE_PORT} is already in use (is Oblivion open twice?)` : e.message)
  })
  server.listen(BRIDGE_PORT, '127.0.0.1', () => { listening = true })
}
