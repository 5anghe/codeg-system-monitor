// @ts-check
// Adapted from Kettu System Monitor 1.1.0, Copyright (c) 2026 Kettu (MIT).
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { open, readlink } from 'node:fs/promises'
import { homedir } from 'node:os'

const execute = promisify(execFile)

/** @typedef {'mac' | 'linux' | 'windows'} System */
/**
 * @typedef {object} Process
 * @property {number} pid
 * @property {number} parent
 * @property {string} name
 * @property {number} cpu Share of one core, in percent.
 * @property {number} memory
 * @property {number} started
 */
/** @typedef {{ port: number, addresses: string[], pid: number | null, name: string, folder: string | null, line: string[] }} Port */
/** @typedef {{ name: string, total: number, free: number }} Disk */
/**
 * @typedef {object} Load
 * @property {number | null} cpu Percent of all cores.
 * @property {number | null} [cpuUser]
 * @property {number | null} [cpuSys]
 * @property {number} cores
 * @property {number} memory
 * @property {number} memoryTotal
 * @property {number} [memApp]
 * @property {number} [memWired]
 * @property {number} [memCompressed]
 * @property {number} swap
 * @property {number} swapTotal
 * @property {number[]} average
 * @property {number} booted
 * @property {Disk[]} disks
 */
/** @typedef {{ load: Load, processes: Process[], own: Set<number> }} Sample */

/** @type {Record<'en' | 'zh-CN', Record<string, string>>} */
const TEXT = {
  en: {
    gone: 'That process has ended already',
    stopped: '{name} was stopped',
    still: '{name} is still running. Force to stop it if it does not end by itself.',
    refused: '{name} could not be stopped: {why}',
    codeg: 'Codeg runs in this process',
    first: 'All others run under this process',
    row: 'CPU {cpu} · Memory {memory}',
    failed: 'Could not read the load of this computer: {why}',
  },
  'zh-CN': {
    gone: '这个进程已经结束',
    stopped: '已停止 {name}',
    still: '{name} 还在运行。如果它一直不退出，可以强制停止。',
    refused: '无法停止 {name}：{why}',
    codeg: 'Codeg 在这个进程里运行',
    first: '其他进程都在它之下运行',
    row: 'CPU {cpu} · 内存 {memory}',
    failed: '无法读取这台电脑的状态：{why}',
  },
}

/** The ports change seldom, and reading them costs more than all the rest. */
const PORTS_FOR_MS = 12_000
const MOST_POINTS = 120
const MOST_ROWS = 60
/** How far off a start may be that is worked out from how long the process has run. */
const SAME_START_MS = 3000

/** @param {string} locale */
const words = (locale) => {
  const table = locale === 'zh-CN' ? TEXT['zh-CN'] : TEXT.en
  return (/** @type {string} */ key, /** @type {Record<string, string | number>} */ values = {}) =>
    table[key].replace(/\{(\w+)\}/g, (_all, name) => String(values[name] ?? ''))
}
/** @param {any} error */
const reason = (error) => String(error?.message ?? error)
/** @param {string} path */
const lastPart = (path) => path.split(/[/\\]/).pop() || path

/** @param {string} command @param {string[]} args @param {boolean} [failing] Whether an exit code is an answer too. */
async function run(command, args, failing = false) {
  try {
    const { stdout } = await execute(command, args, {
      encoding: 'utf8', timeout: 20_000, maxBuffer: 16 * 1024 * 1024,
      windowsHide: true, env: { ...process.env, LC_ALL: 'C' },
    })
    return stdout
  } catch (error) {
    // lsof and df may return useful output even when some entries are inaccessible.
    if (failing && error instanceof Error && 'code' in error && typeof error.code === 'number' && 'stdout' in error) {
      return String(error.stdout)
    }
    throw new Error(`${command}: ${error instanceof Error && 'code' in error ? error.code : 'failed'}`)
  }
}

/** @param {string} script */
const shell = (script) => run('/bin/sh', ['-c', script])
/** @param {string} script */
async function powershell(script) {
  const head = "$ErrorActionPreference = 'SilentlyContinue'\n[Console]::OutputEncoding = [Text.Encoding]::UTF8\n"
  const text = await run('powershell.exe', ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', head + script], true)
  return JSON.parse(text || '{}')
}
/** One of something comes as itself from PowerShell, not as a list. @param {any} value @returns {any[]} */
const list = (value) => (Array.isArray(value) ? value : value ? [value] : [])

/** @returns {Promise<System>} */
async function systemOf() {
  if (process.platform === 'linux') return 'linux'
  if (process.platform === 'darwin') return 'mac'
  if (process.platform === 'win32') return 'windows'
  throw new Error(process.platform)
}


/** How long ago `ps` says it started, such as `01-02:03:04`. @param {string} text */
function elapsed(text) {
  const [, days = '0', hours = '0', minutes, seconds] = /^(?:(\d+)-)?(?:(\d+):)?(\d+):(\d+)$/.exec(text) ?? []
  return ((Number(days) * 24 + Number(hours)) * 60 + Number(minutes)) * 60_000 + Number(seconds) * 1000
}

/**
 * Without the program that listed them and what it started, and with the processes Codeg runs in,
 * which are that program's parents.
 * @param {Process[]} all @param {Process | undefined} lister
 */
function known(all, lister) {
  const byId = new Map(all.map((process) => [process.pid, process]))
  const own = new Set([process.pid, process.ppid])
  if (lister) own.add(lister.pid)
  // The OS reader can be absent from ps. Always start with Node's real parent.
  for (let next = byId.get(process.ppid); next && next.parent > 1 && !own.has(next.parent); next = byId.get(next.parent)) {
    own.add(next.parent)
  }
  return { own, processes: all.filter((process) => process !== lister && (!lister || process.parent !== lister.pid)) }
}

/** @param {string} text @returns {Process[]} */
function readPs(text) {
  /** @type {Process[]} */
  const found = []
  for (const line of text.split('\n')) {
    const parts = /^\s*(\d+)\s+(\d+)\s+([\d.,]+)\s+(\d+)\s+([\d:-]+)\s+(.+)$/.exec(line)
    // One that ended and that its parent has not asked after yet is still listed.
    if (!parts || parts[6].includes('<defunct>')) continue
    found.push({
      pid: Number(parts[1]),
      parent: Number(parts[2]),
      cpu: Number(parts[3].replace(',', '.')),
      memory: Number(parts[4]) * 1024,
      started: Date.now() - elapsed(parts[5]),
      name: lastPart(parts[6].trim()),
    })
  }
  return found
}

const PS = ['-axo', 'pid=,ppid=,pcpu=,rss=,etime=,comm=']

/** @returns {Promise<Sample>} */
async function sampleMac() {
  const [ps, io, vm, ctl, df] = await Promise.all([
    run('ps', PS),
    // Its first line is of all the time since the start, the second of the last second.
    run('iostat', ['-n', '0', '-c', '2', '-w', '1']),
    run('vm_stat', []),
    run('sysctl', ['hw.memsize', 'hw.ncpu', 'kern.boottime', 'vm.loadavg', 'vm.swapusage']),
    run('df', ['-kP'], true),
  ])
  const processes = readPs(ps)
  const ioCols = io.trim().split('\n').pop()?.trim().split(/\s+/) ?? []
  const cpuUser = Number(ioCols[0])
  const cpuSys = Number(ioCols[1])
  const idle = Number(ioCols[2])
  const pageSize = Number(/page size of (\d+)/.exec(vm)?.[1] ?? 16384)
  const pages = (/** @type {string} */ name) => Number(new RegExp(`^"?${name}"?:\\s+(\\d+)`, 'm').exec(vm)?.[1] ?? 0)
  const value = (/** @type {string} */ name) => new RegExp(`^${name}:\\s*(.*)$`, 'm').exec(ctl)?.[1] ?? ''
  const swap = (/** @type {string} */ name) => Number(new RegExp(`${name} = ([\\d.]+)M`).exec(value('vm.swapusage'))?.[1] ?? 0) * 1024 ** 2
  const disks = readDf(df).filter(({ mount }) => mount === '/' || /^\/Volumes\/[^/]+$/.test(mount))
  const memApp = Math.max(0, pages('Anonymous pages') - pages('Pages purgeable')) * pageSize
  const memWired = pages('Pages wired down') * pageSize
  const memCompressed = pages('Pages occupied by compressor') * pageSize
  return {
    ...known(processes, processes.find(({ name, started, parent }) => parent === process.pid && name === 'ps' && Date.now() - started < 10_000)),
    load: {
      cpu: Number.isFinite(idle) ? 100 - idle : null,
      cpuUser: Number.isFinite(cpuUser) ? cpuUser : null,
      cpuSys: Number.isFinite(cpuSys) ? cpuSys : null,
      cores: Number(value('hw.ncpu')) || 1,
      // What Activity Monitor calls the memory used: of programs, of the system, and compressed.
      memory: memApp + memWired + memCompressed,
      memoryTotal: Number(value('hw.memsize')),
      memApp,
      memWired,
      memCompressed,
      swap: swap('used'),
      swapTotal: swap('total'),
      average: (value('vm.loadavg').match(/[\d.]+/g) ?? []).map(Number),
      booted: Number(/sec = (\d+)/.exec(value('kern.boottime'))?.[1] ?? 0) * 1000,
      disks: disks.map(({ mount, total, free }) => ({ name: mount === '/' ? '/' : lastPart(mount), total, free })),
    },
  }
}

/** @param {string} text */
function readDf(text) {
  return text.split('\n').flatMap((line) => {
    const parts = /^(\S.*?)\s+(\d+)\s+(\d+)\s+(-?\d+)\s+\d+%\s+(\/.*)$/.exec(line)
    if (!parts || Number(parts[2]) === 0 || (parts[5] !== '/' && !parts[1].startsWith('/dev/'))) return []
    return [{ device: parts[1], mount: parts[5], total: Number(parts[2]) * 1024, free: Math.max(0, Number(parts[4])) * 1024 }]
  })
}

/** What Linux counts of a process from its start on; the difference of two readings is its load. */
const LINUX = `getconf PAGESIZE; getconf CLK_TCK; echo $$
echo '#stat'; grep '^cpu' /proc/stat
echo '#mem'; cat /proc/meminfo
echo '#load'; cat /proc/loadavg; grep '^btime ' /proc/stat
echo '#df'; df -kP 2>/dev/null
echo '#processes'; cat /proc/[0-9]*/stat 2>/dev/null | awk '{ p = 0; while ((k = index(substr($0, p + 1), ") ")) > 0) p += k; split(substr($0, p + 2), f, " "); print f[2], f[12] + f[13], f[20], f[22], substr($0, 1, p) }'`

/** @type {{ at: number, busy: number, all: number, ticks: Map<string, number> } | null} */
let before = null

/** @returns {Promise<Sample>} */
async function sampleLinux() {
  const text = await shell(LINUX)
  const [head, ...rest] = text.split(/^#/m)
  if (rest.length < 5) throw new Error('/proc')
  const parts = Object.fromEntries(rest.map((part) => [part.slice(0, part.indexOf('\n')), part.slice(part.indexOf('\n') + 1)]))
  const [pageSize, tick, reader] = head.trim().split('\n').map(Number)
  const now = Date.now()
  const [average, boot] = parts.load.trim().split('\n').map((line) => line.split(/\s+/).map(Number))
  const booted = boot[1] * 1000
  if (!booted || !tick || !pageSize) throw new Error('/proc/stat or getconf')
  const [total, ...cores] = parts.stat.trim().split('\n').map((line) => line.trim().split(/\s+/).slice(1, 9).map(Number))
  const all = total.reduce((sum, value) => sum + value, 0)
  const busy = all - total[3] - (total[4] ?? 0)

  const last = before
  /** @type {Map<string, number>} */
  const ticks = new Map()
  /** @type {Process[]} */
  const processes = []
  for (const line of parts.processes.split('\n')) {
    const found = /^(\d+) (\d+) (\d+) (\d+) (\d+) \((.*)\)$/.exec(line)
    if (!found) continue
    const [parent, used, start, pages, pid] = found.slice(1, 6).map(Number)
    const key = `${pid}@${start}`
    ticks.set(key, used)
    const started = booted + (start / tick) * 1000
    const earlier = last?.ticks.get(key)
    const [spent, since] = earlier === undefined || !last ? [used, started] : [used - earlier, last.at]
    const cpu = (spent / tick / Math.max(0.1, (now - since) / 1000)) * 100
    processes.push({ pid, parent, name: found[6], cpu, memory: pages * pageSize, started })
  }
  before = { at: now, busy, all, ticks }
  const kb = (/** @type {string} */ name) => Number(new RegExp(`^${name}:\\s+(\\d+)`, 'm').exec(parts.mem)?.[1] ?? 0) * 1024
  const shown = new Set()
  return {
    // The kernel's own threads take no memory.
    ...known(processes.filter(({ memory }) => memory > 0), processes.find(({ pid }) => pid === reader)),
    load: {
      cpu: last && all > last.all ? ((busy - last.busy) / (all - last.all)) * 100 : (busy / all) * 100,
      cores: cores.length || 1,
      memory: kb('MemTotal') - kb('MemAvailable'),
      memoryTotal: kb('MemTotal'),
      swap: kb('SwapTotal') - kb('SwapFree'),
      swapTotal: kb('SwapTotal'),
      average: average.slice(0, 3),
      booted,
      disks: readDf(parts.df)
        .filter(({ device, mount }) => !/^\/(etc|boot|snap)\//.test(mount) && !device.startsWith('/dev/loop') && !shown.has(device) && shown.add(device))
        .map(({ mount, total: whole, free }) => ({ name: mount, total: whole, free })),
    },
  }
}

const WINDOWS = `$os = Get-CimInstance Win32_OperatingSystem
$own = @(); $next = $PID
while ($next -and $own -notcontains $next) { $own += $next; $next = (Get-CimInstance Win32_Process -Filter "ProcessId=$next").ParentProcessId }
@{
  cpu = (Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'").PercentProcessorTime
  cores = [Environment]::ProcessorCount
  total = $os.TotalVisibleMemorySize; free = $os.FreePhysicalMemory
  swap = (Get-CimInstance Win32_PageFileUsage | Measure-Object CurrentUsage -Sum).Sum
  swapTotal = (Get-CimInstance Win32_PageFileUsage | Measure-Object AllocatedBaseSize -Sum).Sum
  up = ((Get-Date) - $os.LastBootUpTime).TotalSeconds
  own = $own
  disks = @(Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" | ForEach-Object { @{ name = $_.DeviceID; total = $_.Size; free = $_.FreeSpace } })
  processes = @(Get-CimInstance Win32_PerfFormattedData_PerfProc_Process | Where-Object { $_.IDProcess -gt 4 } | ForEach-Object { @{ pid = $_.IDProcess; name = $_.Name; cpu = $_.PercentProcessorTime; memory = $_.WorkingSetPrivate; age = $_.ElapsedTime } })
} | ConvertTo-Json -Compress -Depth 4`

/** @returns {Promise<Sample>} */
async function sampleWindows() {
  const found = await powershell(WINDOWS)
  if (!found.total) throw new Error('powershell.exe')
  const mega = 1024 ** 2
  return {
    own: new Set([process.pid, process.ppid, ...list(found.own)]),
    processes: list(found.processes).map(({ pid, name, cpu, memory, age }) => ({
      pid,
      parent: 0,
      // The second of the same name is `node#1` there.
      name: String(name).replace(/#\d+$/, ''),
      cpu: Number(cpu),
      memory: Number(memory),
      started: Date.now() - Number(age) * 1000,
    })),
    load: {
      cpu: found.cpu === null ? null : Number(found.cpu),
      cores: found.cores,
      memory: (found.total - found.free) * 1024,
      memoryTotal: found.total * 1024,
      swap: Number(found.swap ?? 0) * mega,
      swapTotal: Number(found.swapTotal ?? 0) * mega,
      average: [],
      booted: Date.now() - found.up * 1000,
      disks: list(found.disks).map(({ name, total, free }) => ({ name, total: Number(total), free: Number(free) })),
    },
  }
}

/** @type {{ at: number, cpu: number | null, memory: number }[]} */
const points = []
/** @type {{ at: number, sample: Promise<Sample> } | null} */
let latest = null
/** Two windows that show the page share a reading. */
function sample() {
  if (latest && Date.now() - latest.at < 2000) return latest.sample
  const reading = systemOf()
    .then((on) => (on === 'mac' ? sampleMac() : on === 'linux' ? sampleLinux() : sampleWindows()))
    .then((found) => {
      const { cpu, memory, memoryTotal } = found.load
      points.push({ at: Date.now(), cpu: cpu === null ? null : Math.round(Math.min(100, cpu)) / 100, memory: Math.round((memory / memoryTotal) * 100) / 100 })
      if (points.length > MOST_POINTS) points.shift()
      return found
    })
  latest = { at: Date.now(), sample: reading }
  reading.catch(() => { if (latest?.sample === reading) latest = null })
  return reading
}

// ---- Who holds which port

/**
 * @param {{ port: number, address: string, pid: number | null, name: string }[]} found
 * @returns {Port[]}
 */
function joined(found) {
  /** @type {Map<string, Port>} */
  const ports = new Map()
  for (const { port, address, pid, name } of found) {
    const key = `${port} ${pid}`
    const entry = ports.get(key) ?? { port, addresses: [], pid, name, folder: null, line: [] }
    if (!entry.addresses.includes(address)) entry.addresses.push(address)
    ports.set(key, entry)
  }
  return [...ports.values()].sort((a, b) => a.port - b.port)
}
/** `*:3000`, `127.0.0.1:3000` and `[::1]:3000`. @param {string} text */
function place(text) {
  const at = text.lastIndexOf(':')
  return { address: text.slice(0, at).replace(/^\[|\]$/g, '').replace(/%.*$/, ''), port: Number(text.slice(at + 1)) }
}

async function portsMac() {
  // Ends with 1 when it could not look into every process, which is always so without root.
  const text = await run('lsof', ['-nP', '-iTCP', '-sTCP:LISTEN', '-Fpcn'], true)
  const found = []
  let pid = 0
  let name = ''
  for (const line of text.split('\n')) {
    if (line[0] === 'p') pid = Number(line.slice(1))
    else if (line[0] === 'c') name = line.slice(1)
    else if (line[0] === 'n') found.push({ ...place(line.slice(1)), pid, name })
  }
  const ports = joined(found)
  const ids = [...new Set(ports.map((port) => port.pid))].join(',')
  if (!ids) return ports
  const [folders, lines] = await Promise.all([
    run('lsof', ['-a', '-p', ids, '-d', 'cwd', '-Fpn'], true),
    shell(`ps -ww -o pid=,args= -p ${ids} | cut -c1-2000`),
  ])
  const byId = new Map(ports.map(({ pid: id }) => [id, { folder: /** @type {string | null} */ (null), line: /** @type {string[]} */ ([]) }]))
  let at = 0
  for (const line of folders.split('\n')) {
    if (line[0] === 'p') at = Number(line.slice(1))
    else if (line[0] === 'n' && byId.has(at)) Object.assign(byId.get(at) ?? {}, { folder: line.slice(1) })
  }
  for (const line of lines.split('\n')) {
    const parts = /^\s*(\d+)\s+(.*)$/.exec(line)
    if (parts) Object.assign(byId.get(Number(parts[1])) ?? {}, { line: parts[2].split(/\s+/) })
  }
  return ports.map((port) => ({ ...port, ...byId.get(port.pid) }))
}

/** Reads /proc alone: many servers and containers have neither `ss` nor `lsof`. */
const LINUX_PORTS = `{ cat /proc/net/tcp /proc/net/tcp6; ls -l /proc/[0-9]*/fd; } 2>/dev/null | awk '$4 == "0A" { print "port", $2, $10; want["socket:[" $10 "]"] = 1 } /^.proc.[0-9]/ { at = $1 } ($NF in want) { print "owner", at, $NF }'`

/** An address as the kernel writes it, each four bytes the other way round. @param {string} hex */
function addressOf(hex) {
  if (/^0+$/.test(hex)) return '*'
  if (hex === '00000000000000000000000001000000') return '::1'
  const last = hex.slice(-8)
  if (hex.length > 8 && !/^0{16}FFFF0000/i.test(hex)) return 'ipv6'
  return [6, 4, 2, 0].map((at) => parseInt(last.slice(at, at + 2), 16)).join('.')
}

async function portsLinux() {
  const sockets = (await shell(LINUX_PORTS)).split('\n').map((line) => line.split(' '))
  const owners = new Map(
    sockets.filter(([what]) => what === 'owner').map(([, at, socket]) => [socket.replace(/\D/g, ''), Number(at.split('/')[2])]),
  )
  const found = sockets
    .filter(([what]) => what === 'port')
    .map(([, at, socket]) => {
      const [address, port] = at.split(':')
      return { address: addressOf(address), port: parseInt(port, 16), pid: owners.get(socket) ?? null, name: '' }
    })
  const ports = joined(found)
  /** @type {Map<number | null, Pick<Port, 'folder' | 'line'>>} */
  const details = new Map()
  for (const pid of new Set(ports.map((p) => p.pid))) {
    if (pid === null || !Number.isSafeInteger(pid) || pid <= 0) continue
    const folder = await readlink(`/proc/${pid}/cwd`).catch(() => null)
    // Only program()'s display label is sent to the panel, never the argument list.
    /** @type {string[]} */
    let line = []
    const file = await open(`/proc/${pid}/cmdline`, 'r').catch(() => null)
    if (file) {
      try {
        const { buffer, bytesRead } = await file.read(Buffer.alloc(2000), 0, 2000, 0)
        line = buffer.toString('utf8', 0, bytesRead).split('\0').filter(Boolean)
      } catch { /* The process may have exited. */ }
      finally { await file.close() }
    }
    details.set(pid, { folder, line })
  }
  return ports.map((port) => ({ ...port, ...details.get(port.pid) }))
}

async function portsWindows() {
  const found = await powershell(`$open = @(Get-NetTCPConnection -State Listen)
$names = @{}
foreach ($id in ($open | Select-Object -ExpandProperty OwningProcess -Unique)) { $p = Get-CimInstance Win32_Process -Filter "ProcessId=$id"; $names["$id"] = @{ name = $p.Name; line = $p.CommandLine } }
@{ ports = @($open | ForEach-Object { @{ port = $_.LocalPort; address = $_.LocalAddress; pid = $_.OwningProcess } }); names = $names } | ConvertTo-Json -Compress -Depth 4`)
  const names = found.names ?? {}
  const rows = list(found.ports).map(({ port, address, pid }) => ({
    port,
    pid,
    address: address === '0.0.0.0' || address === '::' ? '*' : address,
    name: String(names[pid]?.name ?? '').replace(/\.exe$/i, ''),
  }))
  return joined(rows).map((port) => ({
    ...port,
    line: (String(names[port.pid ?? '']?.line ?? '').slice(0, 2000).match(/"[^"]*"|\S+/g) ?? []).map((part) => part.replace(/"/g, '')),
  }))
}

/** @type {{ at: number, ports: Promise<Port[]> } | null} */
let latestPorts = null
function portsOf() {
  if (latestPorts && Date.now() - latestPorts.at < PORTS_FOR_MS) return latestPorts.ports
  const reading = systemOf().then((on) => (on === 'mac' ? portsMac() : on === 'linux' ? portsLinux() : portsWindows()))
  latestPorts = { at: Date.now(), ports: reading }
  reading.catch(() => { if (latestPorts?.ports === reading) latestPorts = null })
  return reading
}

const RUNNERS = /^(node|nodejs|bun|deno|python[\d.]*|ruby|php|perl|java|tsx|bash|sh|zsh)$/i
/** Options that take the next word as their value. */
const TAKES = /^(-r|--require|--import|--loader|--experimental-loader|-cp|-classpath|--class-path|-p|--module-path|-e|--eval|-c|-W|-X)$/

/**
 * What an interpreter runs, by its file's name alone: the rest of a command line may hold a secret.
 * @param {string} name @param {string[]} line
 */
function program(name, line) {
  if (!RUNNERS.test(name) || line.length < 2) return name
  for (let index = 1; index < line.length; index += 1) {
    const part = line[index]
    if (part === '-m' || part === '-jar') return line[index + 1] ? `${name} · ${lastPart(line[index + 1])}` : name
    if (part === '-e' || part === '-c' || part === '--eval') return name
    if (TAKES.test(part)) index += 1
    else if (!part.startsWith('-') && !/^(run|x|exec)$/.test(part)) return `${name} · ${lastPart(part)}`
  }
  return name
}

// ---- The page

/** @param {Process} process */
const keyOf = ({ pid, started }) => `${pid}@${Math.round(started)}`

/** @param {number} share */
const toneOf = (share) => (share >= 95 ? /** @type {const} */ ('error') : share >= 85 ? /** @type {const} */ ('warning') : /** @type {const} */ ('neutral'))

/** @param {string} locale */
export async function status(locale) {
  const { load } = await sample()
  const memory = Math.round((load.memory / load.memoryTotal) * 100)
  const cpu = load.cpu === null ? '—' : `${Math.round(Math.min(100, load.cpu))}%`
  return {
    text: words(locale)('row', { cpu, memory: `${memory}%` }),
    compactText: `${cpu} · ${memory}%`, tone: toneOf(memory),
  }
}

/** Linux exposes the precise start tick. Other platforms estimate age in seconds.
 * @param {Process | undefined} proc @param {number} started
 */
function sameProcess(proc, started) {
  if (!proc) return false
  return process.platform === 'linux' ? Math.round(proc.started) === started : Math.abs(proc.started - started) < SAME_START_MS
}

/** @param {unknown} input @param {string} locale @param {AbortSignal} signal */
export async function stop(input, locale, signal) {
  const say = words(locale)
  if (!input || typeof input !== 'object' || !('pid' in input) || !('started' in input) || !('force' in input)) return { error: say('gone') }
  const { pid, started, force } = input
  if (typeof pid !== 'number' || !Number.isSafeInteger(pid) || pid < 1 || typeof started !== 'number' || !Number.isSafeInteger(started) || started <= 0 || typeof force !== 'boolean') return { error: say('gone') }
  if (pid === 1) return { error: say('first') }
  latest = null
  const { processes, own } = await sample()
  if (own.has(pid)) return { error: say('codeg') }
  const found = processes.find((item) => item.pid === pid)
  if (!found || !sameProcess(found, started)) return { error: say('gone') }
  const { name } = found
  signal.throwIfAborted()
  try {
    if (process.platform === 'win32') await run('taskkill.exe', ['/PID', String(pid), ...(force ? ['/F'] : [])])
    else process.kill(pid, force ? 'SIGKILL' : 'SIGTERM')
  } catch (err) {
    return { error: say('refused', { name, why: reason(err) }) }
  }
  latestPorts = null
  for (let turn = 0; turn < 6; turn += 1) {
    await new Promise((resolve) => setTimeout(() => resolve(null), 400))
    latest = null
    const now = (await sample()).processes.find((process) => process.pid === pid)
    if (!sameProcess(now, started)) return { notice: say('stopped', { name }) }
  }
  return { notice: say('still', { name }) }
}

// ---- Custom workbench snapshot

/** @param {string} locale @param {boolean} [forceFresh] */
export async function snapshot(locale, forceFresh = false) {
  try {
    if (forceFresh) {
      latest = null
      latestPorts = null
    }
    const [on, { load, processes, own }, rawPorts] = await Promise.all([systemOf(), sample(), portsOf()])
    const byId = new Map(processes.map((process) => [process.pid, process]))
    const home = homedir()
    const short = (/** @type {string} */ folder) => (home && folder.startsWith(`${home}/`) ? `~${folder.slice(home.length)}` : folder)
    /** @type {Map<number, number[]>} */
    const portsByPid = new Map()
    const serializedPorts = rawPorts.map(({ port, addresses, pid, name, folder, line }) => {
      const proc = pid === null ? undefined : byId.get(pid)
      const label = program(proc?.name ?? name, line)
      const local = addresses.every((address) => /^(127\.|::1$|localhost$)/.test(address))
      if (pid !== null) {
        const list = portsByPid.get(pid) ?? []
        if (!list.includes(port)) list.push(port)
        portsByPid.set(pid, list)
      }
      return {
        id: `${port}@${proc ? keyOf(proc) : pid}`,
        port,
        addresses,
        local,
        pid,
        started: proc ? Math.round(proc.started) : null,
        program: label || '',
        folder: folder && folder !== '/' ? folder : null,
        shortFolder: folder && folder !== '/' ? short(folder) : null,
        folderName: folder && folder !== '/' ? lastPart(folder) : null,
        isOwn: pid !== null && own.has(pid),
        isInit: pid === 1,
        cpu: proc ? proc.cpu : null,
        memory: proc ? proc.memory : null,
      }
    })

    // Include top CPU, top memory, and any process holding a port even when outside the top lists.
    const portPids = new Set(rawPorts.map((p) => p.pid).filter((pid) => pid !== null))
    const picked = new Set([
      ...[...processes].sort((a, b) => b.cpu - a.cpu).slice(0, MOST_ROWS),
      ...[...processes].sort((a, b) => b.memory - a.memory).slice(0, MOST_ROWS),
      ...processes.filter((p) => portPids.has(p.pid)),
    ])
    const serializedProcesses = [...picked]
      .sort((a, b) => b.cpu - a.cpu || b.memory - a.memory)
      .map((proc) => ({
        id: keyOf(proc),
        pid: proc.pid,
        parent: proc.parent,
        name: proc.name,
        cpu: Math.round(proc.cpu * 10) / 10,
        memory: proc.memory,
        started: Math.round(proc.started),
        isOwn: own.has(proc.pid),
        isInit: proc.pid === 1,
        ports: (portsByPid.get(proc.pid) ?? []).sort((a, b) => a - b),
      }))

    return {
      type: 'snapshot',
      system: on,
      now: Date.now(),
      load: {
        ...load,
        cpu: load.cpu === null ? null : Math.min(100, Math.round(load.cpu * 10) / 10),
      },
      points: points.slice(-MOST_POINTS),
      ports: serializedPorts,
      processes: serializedProcesses,
      totalProcesses: processes.length,
    }
  } catch (error) {
    return { type: 'error', text: words(locale)('failed', { why: reason(error) }) }
  }
}
