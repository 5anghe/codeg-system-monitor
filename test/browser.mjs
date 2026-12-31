import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { mkdir } from 'node:fs/promises'

// Drive the packaged frame with synthetic data so the screenshots contain no host details.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 730 }, locale: 'zh-CN', timezoneId: 'UTC',
    deviceScaleFactor: process.env.SHOTS ? 1.5 : 1,
  })
  const errors = []
  page.on('pageerror', e => { errors.push(e.message); console.error(e.message) })
  page.setDefaultTimeout(10000)
  await page.addInitScript(() => {
    const now = Date.parse('2026-09-10T10:36:20Z')
    const gb = 2 ** 30
    const processes = [
      ['node', 5173, 'studio', 26.8, 629], ['codeg-server', 3080, 'workspace', 10.5, 434],
      ['python', 8000, 'notebooks', 6.2, 820], ['postgres', 5432, 'data', 3.8, 216],
      ['redis-server', 6379, 'cache', 2.6, 83], ['esbuild', null, null, 1.5, 64],
      ['vite', 41733, 'docs', 0.8, 130], ['systemd', null, null, 0.2, 23],
      ['nginx', 443, 'web', 1.3, 104], ['nginx', 80, 'web', 1.1, 84],
      ['tsserver', null, null, 0.6, 327], ['git', null, null, 0.4, 33],
      ['docker', null, null, 0.5, 147], ['bash', null, null, 0.1, 12],
    ].map(([name, port, folder, cpu, mb], idx) => {
      const started = now - 7162000 * (idx + 1)
      const pid = [4520, 1538123, 9017, 867, 931, 145287, 146931, 1, 814, 815, 97812, 9612, 1266, 4504][idx]
      return { name, pid, id: `${pid}@${started}`, parent: 1, started, cpu, memory: mb * 2 ** 20,
        isOwn: idx === 1, isInit: idx === 7, ports: port ? [port] : [], folder }
    })
    const ports = processes.filter(p => p.ports.length).map(p => ({
      ...p, id: `${p.ports[0]}@${p.id}`, port: p.ports[0], program: p.name,
      folder: `/home/user/${p.folder}`, shortFolder: `~/${p.folder}`, folderName: p.folder,
      addresses: [p.isOwn || p.name === 'nginx' ? '*' : '127.0.0.1'], local: !p.isOwn && p.name !== 'nginx',
    })).sort((a,b) => a.port-b.port)
    const points = Array.from({length: 76}, (_,i) => ({ at: now-(75-i)*5000,
      cpu: 0.21 + 0.095*Math.sin(i*0.32) + 0.04*Math.sin(i*3.52) + 0.23*Math.exp(-((i-32)**2)/8),
      memory: 0.46+Math.sin(i*0.21)*0.009 + (i>=25 ? 0.04 : 0) + (i>=43 ? 0.048 : 0) }))
    points.at(-1).cpu = 0.246
    const sample = {type:'snapshot', system:'linux', now, load: {
      cpu: 24.6, memory: 8.8*gb, memoryTotal:16*gb, swap:0.46*gb, swapTotal:4*gb,
      booted:now-98624000, cores:8, average:[1.24,1.36,1.18],
      disks:[{name:'/', total:256*gb, free:110*gb}, {name:'/data',total:512*gb, free:362*gb},
          {name:'/mnt/archive',total:1024*gb, free:135*gb}, {name:'/mnt/builds',total:128*gb, free:49*gb}],
    }, points, ports, processes, totalProcesses:processes.length }
    window.calls = []
    Object.defineProperty(navigator, 'clipboard', { value: {writeText: async text => {window.copied = text}} })
    window.addEventListener('message', e => {
      if (e.data.type !== 'codeg-frame-hello') return
      const port = e.ports[0]
      const reply = msg => port.postMessage({jsonrpc:'2.0', ...msg})
      // Codeg can supply a very light chart color and an arbitrary terminal font.
      const context = (locale, mode) => ({ locale, theme: { mode, variables: {
        '--chart-1': mode === 'dark' ? '#28406a' : '#93c5fd', '--font-mono': 'serif',
        '--background': mode === 'dark' ? '#191b20' : '#ffffff',
      } } })
      window.changeContext = (locale,mode) => reply({method:'frame/context',params:context(locale,mode)})
      port.onmessage = ({data}) => {
        window.calls.push(data)
        if (data.method === 'frame/request') {
          const result = data.params.name === 'snapshot' ? sample : {notice:'已停止 node'}
          reply({id:data.id,result})
        }
        if (data.method === 'ui/openUrl') reply({id:data.id,result:{opened:true}})
      }
      reply({method:'frame/ready',params:{context:context('zh-CN','light'),methods:['ui/openUrl'],panel:'overview'}})
    })
    const observer = new MutationObserver(() => {
      if (!document.head) return
      observer.disconnect()
      const boot = document.createElement('script')
      boot.id = 'codeg-frame-bootstrap'
      boot.type = 'application/json'
      boot.textContent = JSON.stringify({version:1,credential:'offline-test'})
      document.head.append(boot)
    })
    observer.observe(document, {childList:true,subtree:true})
  })
  const checkNumbers = async () => {
    const contrasts = await page.evaluate(async () => {
      await document.fonts.ready
      const ctx = document.createElement('canvas').getContext('2d')
      function luminance(color) {
        ctx.fillStyle = color
        ctx.fillRect(0, 0, 1, 1)
        const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data, x => x / 255)
          .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
      }
      const surface = getComputedStyle(document.body).backgroundColor
      return ['.port-num', '.mono-chip', '.mini-pid', '.hist-x', '.hist-line-cpu'].map(selector => {
        const style = getComputedStyle(document.querySelector(selector))
        const line = selector === '.hist-line-cpu'
        if (!line && (!style.fontFamily.includes('Roboto Mono') ||
            !Array.from(document.fonts).some(f => f.family.includes('Roboto Mono') && f.status === 'loaded'))) {
          throw new Error(`Missing bundled font for ${selector}`)
        }
        const fg = luminance(line ? style.stroke : style.color)
        const bg = luminance(selector === '.mono-chip' ? style.backgroundColor : surface)
        return [selector, (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05), line ? 3 : 4.5]
      })
    })
    for (const [selector, ratio, min] of contrasts) assert.ok(ratio >= min, `${selector} contrast ${ratio}`)
    console.log(contrasts.map(([name, value]) => `${name} ${value.toFixed(2)}:1`).join(', '))
  }
  const shot = async name => {
    if (!process.env.SHOTS) return
    await mkdir(process.env.SHOTS, {recursive:true})
    await page.mouse.move(1, 1)
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({path:`${process.env.SHOTS}/${name}.png`, animations:'disabled'})
  }
  const tab = name => page.getByRole('tab',{name:new RegExp(`^${name}`)}).first().click()
  const button = (name, within = page) => within.getByRole('button',{name,exact:true})
  const row = page.locator('.data-table tr').filter({hasText:':5173'}).first()
  await page.goto(pathToFileURL('dist/ui/main.html').href)
  await page.locator('.metric-band').waitFor()
  await checkNumbers()
  await tab('进程')
  await page.getByPlaceholder(/进程名/).fill('4520')
  assert.equal(await page.locator('.data-table tbody tr').count(), 1)
  await page.getByPlaceholder(/进程名/).fill('')
  await tab('端口')
  await row.locator('.port-strong').click()
  const detail = page.locator('.inspector')
  await detail.waitFor()
  await button('在浏览器打开',detail).click()
  await button('http://localhost:5173',detail).click()
  await page.waitForFunction(() => window.copied && window.calls.some(c => c.method === 'ui/openUrl'))
  assert.deepEqual(await page.evaluate(() => [window.copied,window.calls.find(c=>c.method==='ui/openUrl').params.url]), Array(2).fill('http://localhost:5173'))
  await button('停止',detail).click()
  const dialog = page.getByRole('alertdialog')
  await dialog.waitFor()
  await button('取消', dialog).click()
  await dialog.waitFor({state:'hidden'})
  const stops = () => page.evaluate(()=>window.calls.filter(c=>c.params?.name==='stop').map(c=>c.params.input))
  assert.deepEqual(await stops(), [])
  await button('强制停止',detail).click()
  await dialog.waitFor()
  await button('强制停止',dialog).click()
  await page.waitForFunction(()=>window.calls.some(c=>c.params?.name==='stop'))
  const [target] = await stops()
  assert.ok(target.force === true && target.pid === 4520 && target.started > 0)
  await button('关闭面板',detail).click()
  await tab('磁盘')
  assert.equal(await page.locator('.disk-row').count(),4)
  const forced = () => page.evaluate(() => window.calls.filter(c => c.params?.name === 'snapshot' && c.params.input === true).length)
  const before = await forced()
  await button('刷新').click()
  await page.waitForFunction(n => window.calls.filter(c => c.params?.name === 'snapshot' && c.params.input === true).length === n + 1, before)
  await tab('概览')
  await button('暂停采样').click()
  const reads = () => page.evaluate(()=>window.calls.filter(c=>c.params?.name==='snapshot').length)
  const count = await reads()
  await page.waitForTimeout(5100)
  assert.equal(await reads(),count)
  await button('恢复采样').click()
  await page.waitForFunction(n=>window.calls.filter(c=>c.params?.name==='snapshot').length>n,count)
  await page.evaluate(()=>window.changeContext('en','dark'))
  await page.getByRole('tab',{name:/Overview/}).waitFor()
  await checkNumbers()
  const checkLayout = async label => {
    const overflow = await page.evaluate(() => {
      const selectors = ['html', '.toolbar', '.nav-list', '.table-wrap', '.scroll-pane', '.view-col',
        '.metric-cell', '.disk-row', '.port-strong', '.port-num', '.mini-pid', '.process-table tbody td:nth-child(2)', '.inspector', '.insp-head', '.insp-body', '.ui-dialog']
      return [...document.querySelectorAll(selectors.join(','))]
        .filter(el => el.scrollWidth > el.clientWidth + 1)
        .map(el => [el.className, el.scrollWidth - el.clientWidth])
    })
    assert.deepEqual(overflow, [], label + ' has horizontal overflow ' + JSON.stringify(overflow))
  }
  for (const locale of ['en', 'zh-CN']) {
    const zh = locale === 'zh-CN'
    const names = zh ? ['概览','进程','端口','磁盘'] : ['Overview','Processes','Ports','Disks']
    await page.evaluate(lang => window.changeContext(lang, 'light'), locale)
    for (const width of [288, 320, 400, 526, 560, 770, 1100]) {
      await page.setViewportSize({width, height:560})
      for (const [index,name] of names.entries()) {
        await tab(name)
        await checkLayout(`${width} ${name}`)
        if (index !== 1 && index !== 2) continue
        const nodes = page.locator('.data-table .proc-name').filter({hasText:/^node$/})
        assert.ok((await nodes.boundingBox()).width > 24, `${width} ${name} should show the program`)
        if (width !== 288 && width !== 1100) continue
        await nodes.locator('xpath=ancestor::tr').press('Enter')
        await detail.waitFor()
        await checkLayout(`${width} ${name} inspector`)
        await button(zh ? '停止' : 'Stop', detail).click()
        await dialog.waitFor()
        await checkLayout(`${width} ${name} dialog`)
        await button(zh ? '取消' : 'Cancel', dialog).click()
        await dialog.waitFor({state:'hidden'})
        await button(width < 960 ? (zh ? '返回列表' : 'Back') : (zh ? '关闭面板' : 'Close inspector'), detail).click()
        await detail.waitFor({state:'hidden'})
      }
    }
  }
  assert.equal((await stops()).length, 1)
  if (process.env.SHOTS) {
    for (const zh of [true, false]) {
      await page.setViewportSize({width:1200, height:730})
      await page.reload()
      await page.locator('.metric-band').waitFor()
      const language = zh ? 'zh-CN' : 'en'
      const suffix = zh ? '' : '-en'
      const names = zh ? ['概览','进程','端口','磁盘'] : ['Overview','Processes','Ports','Disks']
      const theme = async mode => {
        await page.evaluate(([lang, mode]) => window.changeContext(lang, mode), [language, mode])
        await page.locator(`html[lang="${language}"]${mode === 'dark' ? '.dark' : ':not(.dark)'}`).waitFor()
        await page.getByRole('tab', {name:new RegExp(names[0])}).waitFor()
      }
      await theme('light')
      await shot(`overview${suffix}`)
      await theme('dark')
      await shot(zh ? 'dark-zh' : 'dark')
      await theme('light')
      await page.setViewportSize({width:1200, height:610})
      await tab(names[1])
      await page.locator('.data-table .proc-name').filter({hasText:/^node$/}).click()
      await detail.waitFor()
      await shot(`processes${suffix}`)
      await tab(names[2])
      await row.locator('.port-strong').click()
      await detail.locator('.insp-title').filter({hasText:':5173'}).waitFor()
      await shot(`ports${suffix}`)
      await page.setViewportSize({width:1080, height:470})
      await tab(names[3])
      await shot(`disks${suffix}`)
      await page.setViewportSize({width:320,height:560})
      for (const [i, name] of names.entries()) {
        await tab(name)
        if (await detail.isVisible()) await button(zh ? '返回列表' : 'Back', detail).click()
        await shot(`compact-${i}${suffix}`)
      }
    }
  }
  assert.deepEqual(errors,[])
  console.log('OK: frame, four tabs, locale/theme, URL, clipboard, stop confirmation, pause/resume and layout')
} finally { await browser.close() }
