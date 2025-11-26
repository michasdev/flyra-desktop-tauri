import './styles/global.css'

import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { NuqsAdapter } from 'nuqs/adapters/react-router/v6'
import { Toaster } from '@shared/components/ui/sonner'
import QueryProvider from '@shared/providers/query.provider'
import { UserStoreProvider } from '@user/providers/user-store.provider'
import { ProtectedRoute } from '@auth/components/auth/protected-route'
import DashboardLayout from '@shared/components/dashboard/sidebar-layout'
import { Loader } from 'lucide-react'
import { ThemeProvider } from '@shared/providers/theme.provider'
import { AlertListener } from '@shared/components/AlertListener'

const LoginPage = React.lazy(() => import('@auth/pages/login-page'))
const TeamPage = React.lazy(() => import('@team/pages/team-page'))
const HomePage = React.lazy(() => import('@dashboard/pages/home/home-page'))
const DronePage = React.lazy(() => import('@drone/pages/drone-page'))
const UnknownDronePage = React.lazy(() => import('@drone/pages/unknown-drone-page'))
const UserSettingsPage = React.lazy(() => import('@user/pages/settings'))
const AlertPage = React.lazy(() => import('@shared/pages/alert-page'))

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
      <NuqsAdapter>
        <QueryProvider>
          <UserStoreProvider>
            <Toaster position="top-center" />
            <AlertListener />
            <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/home" />} />
            <Route path="/" element={<ProtectedRoute />}>
              <Route element={<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme"><DashboardLayout /></ThemeProvider>}>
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
                <Route
                  path="user-settings"
                  element={
                    <Suspense fallback={<SuspenseLoader />}>
                      <UserSettingsPage />
                    </Suspense>
                  }
                />
                <Route
                  path="unknown"
                  element={
                    <Suspense fallback={<SuspenseLoader />}>
                      <UnknownDronePage />
                    </Suspense>
                  }
                />
                <Route
                  path="alert"
                  element={
                    <Suspense fallback={<SuspenseLoader />}>
                      <AlertPage />
                    </Suspense>
                  }
                />
                <Route
                    path="team"
                    element={
                      <Suspense fallback={<SuspenseLoader />}>
                        <TeamPage />
                      </Suspense>
                    }
                  />
              </Route>
            </Route>
          </Routes>
        </UserStoreProvider>
      </QueryProvider>
      </NuqsAdapter>
    </Router>
  </React.StrictMode>
)
