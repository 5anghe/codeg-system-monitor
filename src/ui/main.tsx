import { connect } from '@spacering-net/codeg-extension/frame'
import { createRoot } from 'react-dom/client'
import { App } from './app.jsx'
import './codeg.css'

const root = document.getElementById('root')!
connect().then((codeg) => {
  codeg.requestResize(560)
  createRoot(root).render(<App codeg={codeg} />)
}).catch(() => {
  root.textContent = navigator.language.startsWith('zh')
    ? '无法连接 Codeg，请在 Codeg 中重新打开系统监控。'
    : 'Could not connect to Codeg. Reopen System Monitor in Codeg.'
})
