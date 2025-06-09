import { Navigate, useLocation } from 'react-router-dom'
import { useUserStore } from '@/hooks/stores/useUserStore'
import { useLocalStorage } from '@/hooks/misc/useLocalStorage'

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { getItem } = useLocalStorage()
  const location = useLocation()
  const {
    user: { token, id }
  } = useUserStore((store) => store)

  const authToken = getItem('auth-token')
  const isAuthenticated = token && id && authToken === token
  const isLoginPage = location.pathname === '/'

  if (!isAuthenticated && !isLoginPage) {
    return <Navigate to="/" replace />
  }

  if (isAuthenticated && isLoginPage) {
    return <Navigate to="/home" replace />
  }

  return children
}
