import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './pages/Home.jsx'
import ProductPage from './pages/ProductPage.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
    {/* <ProductPage /> */}
  </StrictMode>,
)
