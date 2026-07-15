// import './index.css'
import { App } from './App.tsx'
import { createRoot } from 'preact/compat/client'
import { StrictMode } from 'preact/compat'

createRoot(document.getElementById('app')!).render(
    <StrictMode>
        <App />
    </StrictMode>
)
