import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SugarPage from './SugarPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SugarPage />
  </StrictMode>,
)
