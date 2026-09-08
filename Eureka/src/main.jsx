import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClientProvider,QueryClient } from '@tanstack/react-query'
import App from './App.jsx'

const query = new QueryClient

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={query}>
      <Suspense fallback={<div>jdiojewf</div>}>
        <App />
      </Suspense>
    </QueryClientProvider>
  </StrictMode>
)
