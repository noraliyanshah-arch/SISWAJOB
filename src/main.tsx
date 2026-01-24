import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import './index.css'

console.log('main.tsx: Starting app initialization...')

const rootElement = document.getElementById('root')

if (!rootElement) {
  console.error('Root element not found!')
  document.body.innerHTML = '<div style="padding: 50px; color: red; font-size: 24px;">ERROR: Root element not found!</div>'
  throw new Error('Root element not found')
}

console.log('main.tsx: Root element found, rendering app...')

try {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ErrorBoundary>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ErrorBoundary>
    </React.StrictMode>,
  )
  console.log('main.tsx: App rendered successfully!')
} catch (error) {
  console.error('main.tsx: Error rendering app:', error)
  rootElement.innerHTML = `
    <div style="padding: 50px; color: red;">
      <h1>Error Rendering App</h1>
      <pre>${error instanceof Error ? error.message : String(error)}</pre>
    </div>
  `
}
