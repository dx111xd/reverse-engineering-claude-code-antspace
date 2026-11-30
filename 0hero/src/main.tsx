import { createRoot } from 'react-dom/client'
import './theme/tokens.css'
import './App.css'
import App from './App'
import { GarageProvider } from './garage/GarageContext'

// Bez React.StrictMode: jádro (unkernel) je těžký singleton a dvojitá
// inicializace ve vývoji by bootovala VM dvakrát.
createRoot(document.getElementById('root')!).render(
  <GarageProvider>
    <App />
  </GarageProvider>,
)
