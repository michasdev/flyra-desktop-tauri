import { useLocalStorage } from '@shared/hooks/misc/useLocalStorage'
import { useNavigate } from 'react-router-dom'

export const useAuth = () => {
  const { destroyAll } = useLocalStorage()
  const nav = useNavigate()
  const logout = () => {
    destroyAll()
    nav('/')
  }
  return {
    logout
  }
}
//aq vms colocar utilitarios (tipo pra pegar o usuario atual, ver se ta autenticado, etc)
