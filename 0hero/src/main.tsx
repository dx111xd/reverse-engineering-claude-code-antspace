import { createRoot } from 'react-dom/client'
import './theme/tokens.css'
import './App.css'
import App from './App'
import { GarageProvider } from './garage/GarageContext'
import { MechanicProvider } from './mechanic/MechanicContext'

// Bez React.StrictMode: jádro (unkernel) je těžký singleton a dvojitá
// inicializace ve vývoji by bootovala VM dvakrát.
createRoot(document.getElementById('root')!).render(
  <MechanicProvider>
    <GarageProvider>
      <App />
    </GarageProvider>
  </MechanicProvider>,
)
