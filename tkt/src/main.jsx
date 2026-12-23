import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary'
import ServerWakeNotice from './components/ServerWakeNotice'

// retry: false, car apiFetch gère déjà les nouveaux essais. Sans ça, TanStack
// Query en ajoute 3 de plus par requête, et un 401 déclencherait 4 déconnexions.
const query = new QueryClient({
  defaultOptions: { queries: { retry: false } },
})


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={query}>
        <App client={query}/>
        <ServerWakeNotice />
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>
)