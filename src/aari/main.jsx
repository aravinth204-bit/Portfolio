import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AariPage from './AariPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AariPage />
  </StrictMode>,
)
