import './styles/global.css'

import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import LoginPage from './pages/login/login-page'
import HomePage from './pages/home/home-page'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import QueryProvider from './providers/query.provider'
import { UserStoreProvider } from '@/providers/stores/user-store.provider'
import DronePage from '@/pages/drone/drone-page'
import { ProtectedRoute } from '@/components/shared/auth/protected-route'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Router>
      <QueryProvider>
        <UserStoreProvider>
          <Suspense
            fallback={
              <div className="h-full w-full bg-background flex items-center justify-center"></div>
            }
          >
            <Toaster position="top-center" />
            <Routes>
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <LoginPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/home"
                element={
                  <ProtectedRoute>
                    <HomePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/drone"
                element={
                  <ProtectedRoute>
                    <DronePage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </Suspense>
        </UserStoreProvider>
      </QueryProvider>
    </Router>
  </React.StrictMode>
)
