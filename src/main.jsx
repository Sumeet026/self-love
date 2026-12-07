import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css'

const rootEl = document.getElementById('root')

const showFatalError = (message) => {
  if (!rootEl) return
  console.error('[SpeakUp]', message)
  if (rootEl.childElementCount > 0) return
  rootEl.innerHTML = `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;font-family:system-ui,sans-serif;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%)">
      <div style="max-width:520px;background:#0f172a;color:#e2e8f0;border:1px solid rgba(255,255,255,.15);border-radius:16px;padding:24px;box-shadow:0 20px 50px -15px rgba(0,0,0,.5)">
        <h1 style="font-size:18px;margin:0 0 8px;color:#fff">SpeakUp could not start</h1>
        <p style="font-size:14px;margin:0 0 12px;line-height:1.5">${message}</p>
        <button onclick="location.reload()" style="background:#7c3aed;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:14px;cursor:pointer">Reload page</button>
      </div>
    </div>`
}

window.addEventListener('error', (event) => {
  showFatalError(event.message || 'An unknown script error occurred.')
})

window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason
  showFatalError(reason?.message || String(reason) || 'A network request failed.')
})

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
