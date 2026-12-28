import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource-variable/jetbrains-mono'
import './styles/icons.css'
import './index.css'
import App from './App.tsx'
import { startSmoothScroll } from './lib/smoothScroll'
import { startSpotlight } from './lib/spotlight'

startSmoothScroll()
startSpotlight()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
