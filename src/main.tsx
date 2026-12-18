import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PrefsProvider } from './prefs'
import { Shell } from './components/Shell'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrefsProvider>
      <Shell />
    </PrefsProvider>
  </StrictMode>,
)
