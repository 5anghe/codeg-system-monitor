import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { cp, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { test } from 'node:test'

// Start the actual entry point away from the source tree and its node_modules.
test('standalone package speaks Codeg JSON-RPC on stdio', { timeout: 30000 }, async t => {
  const root = await mkdtemp(join(tmpdir(), 'codeg-monitor-stdio-'))
  const dir = join(root, 'extension')
  t.after(() => rm(root, { recursive: true, force: true }))
  await cp(process.env.MONITOR_PACKAGE || 'dist', dir, { recursive: true })
  const manifest = JSON.parse(await readFile(join(dir, 'codeg-extension.json'), 'utf8'))
  const { id, version, title, runtime, contributes } = manifest
  const [panel] = contributes.panels
  const html = await readFile(join(dir, panel.entry), 'utf8')
  assert.match(html, /<script>/)
  assert.doesNotMatch(html, /<script[^>]*\bsrc=|<link[^>]*\brel="stylesheet"/i)
  const child = spawn(process.execPath, [runtime.main], {
    cwd: dir, env: { ...process.env, CODEG_EXTENSION_ID: id, NODE_PATH: '' },
    stdio: ['pipe', 'pipe', 'inherit'],
  })
  const done = once(child, 'close')
  t.after(async () => {
    if (child.exitCode === null && !child.signalCode) child.kill()
    await done
  })
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]()
  const send = message => child.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...message }) + '\n')
  async function request(id, method, params) {
    send({ id, method, params })
    while (true) {
      const line = await lines.next()
      assert.ok(!line.done, `Extension exited before answering ${method}`)
      const response = JSON.parse(line.value)
      if (response.method === 'ui/statusBar') continue
      assert.equal(response.id, id)
      assert.ifError(response.error)
      return response.result
    }
  }
  const os = process.platform === 'win32' ? 'windows' : process.platform
  const result = await request(1, 'initialize', {
    api: { major: 1, minor: 7 }, codegVersion: '0.62.0', grantedCapabilities: [],
    extension: { id, version, name: title.en, instance: id, activation: 'test', dataDir: join(root, 'data') },
    settings: {}, locale: 'zh-CN', mode: 'normal', platform: `${os}-${process.arch === 'arm64' ? 'aarch64' : 'x86_64'}`,
  })
  assert.deepEqual(result.handlers.panels, [panel.id])
  assert.equal(result.statusBar[0].id, contributes.statusBar[0].id)
  send({ method: 'initialized' })
  const sample = await request(2, 'panel/request', { panel: panel.id, name: 'snapshot' })
  assert.equal(sample.type, 'snapshot', sample.text)
  assert.ok(sample.load.memoryTotal > 0 && sample.totalProcesses > 0)
  await request(3, 'shutdown', {})
  send({ method: 'exit' })
  assert.deepEqual(await done, [0, null])
})
