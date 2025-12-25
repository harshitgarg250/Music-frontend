import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { PlayerProvider } from './state/player-context'
import './index.css'

const rootEl = document.getElementById('root')

if (!rootEl) {
  throw new Error('Root container not found')
}

createRoot(rootEl).render(
  <StrictMode>
    <BrowserRouter>
      <PlayerProvider>
        <App />
      </PlayerProvider>
    </BrowserRouter>
  </StrictMode>,
)
