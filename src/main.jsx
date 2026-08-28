import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const root = document.getElementById('root')

if (!root) {
  throw new Error('Root element was not found')
}

const app = <App />

createRoot(root).render(app)
