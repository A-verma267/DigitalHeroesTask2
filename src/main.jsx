import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ZoukPage from './ZoukPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ZoukPage />
  </StrictMode>,
)
