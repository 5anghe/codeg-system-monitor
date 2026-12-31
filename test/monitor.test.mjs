import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { test } from 'node:test'
import { setTimeout as sleep } from 'node:timers/promises'
import { createTestHost } from '@spacering-net/codeg-extension/testing'
import runtime from '../dist/dist/index.js'
import { portUrl } from '../src/ui/actions.js'

async function setup(t) {
  const host = createTestHost({ locale: 'zh-CN', grantedCapabilities: [] })
  await host.load(runtime.default)
  t.after(() => host.unload())
  return { host, request: (name, input) => host.requestPanel('overview', name, input) }
}

test('localhost address matches Kettu and accepts only a numeric port', () => {
  for (const port of [1, 5173, 65535]) assert.equal(portUrl(port), `http://localhost:${port}`)
  for (const invalid of [0, 65536, 2.5, -1, NaN, '80/a', null]) assert.throws(() => portUrl(invalid), RangeError)
})

test('packaged extension, concurrent snapshots and localized status item', async t => {
  const { host, request } = await setup(t)
  const [a, b] = await Promise.all([request('snapshot'), request('snapshot')])
  assert.equal(a.type, 'snapshot', a.text)
  assert.deepEqual(a.points, b.points)
  assert.equal(a.points.length, 1)
  assert.ok(a.load.memoryTotal > 0 && a.load.memory > 0 && a.load.cores > 0)
  assert.ok(a.load.disks.some(d => d.total > 0 && d.free >= 0))
  assert.ok(a.load.cpu === null || (a.load.cpu >= 0 && a.load.cpu <= 100))
  assert.ok(a.processes.length && a.processes.length <= a.totalProcesses)
  assert.ok(a.ports.every(port => !('line' in port) && !('cmdline' in port)))
  const fresh = await request('snapshot', true)
  assert.equal(fresh.points.length, 2)
  assert.match(host.statusBar.get('load').text, /CPU .*内存/)
  await host.setLocale('en')
  await sleep(50)
  assert.match(host.statusBar.get('load').text, /CPU .*Memory/)
})

test('invalid input, PID 1 and extension ancestry cannot be stopped', async t => {
  const { request } = await setup(t)
  const invalid = [null, {}, { pid: 0, started: 1, force: false }, { pid: -1, started: 1, force: true },
    { pid: '1', started: 1, force: true }, { pid: 1, started: 1, force: 'true' }]
  for (const input of invalid) assert.ok((await request('stop', input)).error)
  for (const pid of [1, process.pid, process.ppid]) {
    const result = await request('stop', { pid, started: 1, force: true })
    assert.match(result.error, pid === 1 ? /其他进程/ : /Codeg/)
  }
})

// Only a disposable child created here ever receives a signal. It advertises its
// ephemeral loopback port through an IPC pipe, and exits if the test goes away.
for (const force of [false, true]) {
  test(`Linux TCP ownership, start time recheck and ${force ? 'SIGKILL' : 'SIGTERM'}`, { skip: process.platform !== 'linux', timeout: 15000 }, async t => {
    const child = spawn(process.execPath, ['-e', `
      const server = require('node:net').createServer()
      process.on('disconnect', () => process.exit(0))
      server.listen(0, '127.0.0.1', () => process.send(server.address().port))
    `, 'private-test-argument'], { stdio: ['ignore', 'ignore', 'ignore', 'ipc'] })
    const done = once(child, 'exit')
    t.after(async () => {
      if (child.exitCode === null && !child.signalCode) child.kill('SIGKILL')
      await done
    })
    const [port] = await once(child, 'message')
    const { request } = await setup(t)
    const data = await request('snapshot', true)
    const row = data.ports.find(p => p.port === port && p.pid === child.pid)
    assert.ok(row?.local && row.started)
    assert.equal(row.folder, process.cwd())
    assert.ok(!JSON.stringify(row).includes('private-test-argument'))
    assert.ok(data.processes.some(p => p.pid === child.pid && p.ports.includes(port)))
    const target = { pid: child.pid, started: row.started, force }
    assert.ok((await request('stop', { ...target, started: row.started + 1 })).error)
    assert.equal(child.signalCode, null)
    const result = await request('stop', target)
    assert.match(result.notice, /已停止/)
    assert.equal((await done)[1], force ? 'SIGKILL' : 'SIGTERM')
    const updated = await request('snapshot', true)
    assert.ok(!updated.ports.some(p => p.port === port && p.pid === child.pid))
  })
}
