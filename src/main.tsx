import React from 'react'
import ReactDOM from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Phase 4: HelmetProvider enables dynamic <head> management across all routes */}
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>,
)
