import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import DoomPage from './DoomPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DoomPage />
  </StrictMode>,
)
