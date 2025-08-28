import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useUserStore } from '@user/hooks/stores/useUserStore'
import { useLocalStorage } from '@shared/hooks/misc/useLocalStorage'

export const ProtectedRoute = () => {
  const { getItem } = useLocalStorage()
  const location = useLocation()
  const {
    user: { token, id }
  } = useUserStore((store) => store)

  const authToken = getItem('auth-token')

  const isAuthenticated = token && id && authToken === token
  const isLoginPage = location.pathname === '/login'
  if (!isAuthenticated && !isLoginPage) {
    return <Navigate to="/login" replace />
  }

  if (isAuthenticated && isLoginPage) {
    return <Navigate to="/home" replace />
  }

  if (isAuthenticated && location.pathname === "/") {
    return <Navigate to="/home" replace />
  }

  return <Outlet />
}
