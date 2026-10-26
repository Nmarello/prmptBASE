import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ShutDown from './pages/ShutDown.tsx'

// prmptVAULT shut down on Oct 19, 2026: every route serves the shutdown page (public/_redirects
// rewrites all paths to index.html). The app, auth and analytics are no longer mounted.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ShutDown />
  </StrictMode>,
)
