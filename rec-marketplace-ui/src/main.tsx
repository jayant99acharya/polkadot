import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './style.css'

import { UseInkathonProvider, development } from '@scio-labs/use-inkathon'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UseInkathonProvider
      appName="REC Marketplace"
      defaultChain={development}
      deployments={Promise.resolve([])}
    >
      <App />
    </UseInkathonProvider>
  </StrictMode>,
)
