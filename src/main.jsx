import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ApolloProvider } from '@apollo/client/react'

import App from './App.jsx'
import { apolloClient } from './services/apolloClient'
import './index.css'

async function iniciarAplicacion() {
  const { worker } = await import('./mocks/browser')

  await worker.start({
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
    onUnhandledRequest: 'bypass',
  })

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={apolloClient}>
        <App />
      </ApolloProvider>
    </StrictMode>
  )
}

iniciarAplicacion().catch((error) => {
  console.error('Error al iniciar Fitness Tracker:', error)
})
