import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './contexts/AuthContext'
import { AdminProvider } from './contexts/AdminContext'
import { ReportsProvider } from './contexts/ReportsContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <AdminProvider>
        <ReportsProvider>
          <App />
        </ReportsProvider>
      </AdminProvider>
    </AuthProvider>
  </StrictMode>,
)
