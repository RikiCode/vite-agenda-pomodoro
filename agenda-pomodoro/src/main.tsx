import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import * as notas from './typescript/notas.tsx'
import * as timer from './typescript/pTimer.tsx'
import './index.css'
import App from './App.tsx'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
