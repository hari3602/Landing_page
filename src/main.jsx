import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Philosophy from './components/studio/Philosophy.jsx'
import ProductGrid from './components/studio/ProductGrid.js'
import TrustMetrics from "./components/studio/TrustMetrics.tsx";
import Process from "./components/studio/Process.tsx";
import BlogPreview from "./components/studio/BlogPreview.tsx";
import FinalCTA from "./components/studio/FinalCTA.tsx";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
    {/* <App /> */}
    <Philosophy />
    <ProductGrid />
    <TrustMetrics />
    <Process />
    <BlogPreview />
    <FinalCTA />
  </StrictMode>,
)
