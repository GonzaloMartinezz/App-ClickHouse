import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ApartmentDetailPage from './pages/ApartmentDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import OwnerPage from './pages/OwnerPage'
import AdminPage from './pages/AdminPage'
import LoginPage from './pages/LoginPage'
import ProtectedRoute from './components/auth/ProtectedRoute'
import { ApartmentProvider } from './context/ApartmentContext'
import { AuthProvider } from './context/AuthContext'
import { SettingsProvider } from './context/SettingsContext'

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <ApartmentProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="propietario" element={<OwnerPage />} />
                <Route path="departamento/:slug" element={<ApartmentDetailPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
              
              {/* Protected Admin routes */}
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute>
                    <AdminPage />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </BrowserRouter>
        </ApartmentProvider>
      </SettingsProvider>
    </AuthProvider>
  )
}
