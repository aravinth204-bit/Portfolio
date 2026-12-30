import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import IsaiPage from './IsaiPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IsaiPage />
  </StrictMode>,
)
