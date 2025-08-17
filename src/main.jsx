import { StrictMode } from 'react'
import '@fortawesome/fontawesome-free/css/all.min.css' 
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthContextProvider from './Context/login.context.jsx'
import ThemeContextProvider from './Context/Theme.con.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'



const queryClient = new QueryClient()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>

    <ThemeContextProvider>

    <AuthContextProvider>
    <App />

    </AuthContextProvider>
    </ThemeContextProvider>
    </QueryClientProvider>
  </StrictMode>,
)
