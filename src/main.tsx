import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'amfe-flexible' // 引入 flexible 适配方案
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
