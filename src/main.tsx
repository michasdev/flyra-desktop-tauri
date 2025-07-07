  import './styles/global.css'
  
  import React, { Suspense } from 'react'
  import ReactDOM from 'react-dom/client'
  import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
  import { Toaster } from '@/components/ui/sonner'
  import QueryProvider from './providers/query.provider'
  import { UserStoreProvider } from '@/providers/stores/user-store.provider'
  import { ProtectedRoute } from '@/components/shared/auth/protected-route'
  import DashboardLayout from '@/components/dashboard/sidebar-layout'
  import { Loader } from 'lucide-react'
  
  const LoginPage = React.lazy(() => import('@/pages/login/login-page'))
  const HomePage = React.lazy(() => import('@/pages/home/home-page'))
  const DronePage = React.lazy(() => import('@/pages/drone/drone-page'))
  
  const SuspenseLoader = () => {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Loader className="animate-spin" />
      </div>
    )
  }
  
  ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
      <Router>
        <QueryProvider>
          <UserStoreProvider>
            <Toaster position="top-center" />
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<Navigate to="/home" />} />
              <Route path="/" element={<ProtectedRoute />}>
                <Route element={<DashboardLayout />}>
                  <Route
                    path="home"
                    element={
                      <Suspense fallback={<SuspenseLoader />}>
                        <HomePage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="drone"
                    element={
                      <Suspense fallback={<SuspenseLoader />}>
                        <DronePage />
                      </Suspense>
                    }
                  />
                </Route>
              </Route>
            </Routes>
          </UserStoreProvider>
        </QueryProvider>
      </Router>
    </React.StrictMode>
  )
