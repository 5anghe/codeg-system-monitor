import { defineExtension } from '@spacering-net/codeg-extension'
import { snapshot, status, stop } from './monitor.js'

let disposeStatus: (() => void) | undefined

export default defineExtension({
  activate(codeg) {
    const locale = () => codeg.locale.startsWith('zh') ? 'zh-CN' : 'en'
    codeg.panels.handle('overview', {
      snapshot: (input) => snapshot(locale(), input === true),
      stop: (input, { signal }) => stop(input, locale(), signal),
    })

    const label = () => locale() === 'zh-CN' ? '系统监控' : 'System Monitor'
    const fallback = () => codeg.statusBar.set('load', { icon: 'activity', text: label() })
    let active = true
    let pending = false
    const update = async () => {
      if (pending || !active) return
      pending = true
      try {
        const summary = await status(locale())
        if (active) codeg.statusBar.set('load', { icon: 'activity', ...summary, tooltip: label() })
      } catch {
        if (active) fallback()
      } finally {
        pending = false
      }
    }
    fallback()
    void update()
    const timer = setInterval(update, 15_000)
    timer.unref()
    const language = codeg.onDidChangeLocale(update)
    disposeStatus = () => {
      active = false
      clearInterval(timer)
      language.dispose()
    }
  },
  deactivate() {
    disposeStatus?.()
    disposeStatus = undefined
  },
})
