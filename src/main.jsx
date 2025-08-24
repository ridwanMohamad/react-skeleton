import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from '@/app/App.jsx'
import { Providers } from './app/providers/Providers.jsx'

createRoot(document.getElementById('root')).render(
  <Providers>
    <App />
  </Providers>,
)
