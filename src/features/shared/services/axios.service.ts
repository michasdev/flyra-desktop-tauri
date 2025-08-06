import { ENVIRONMENT } from '@shared/constants/environment'
import { useLocalStorage } from '@shared/hooks/misc/useLocalStorage'
import AxiosPrimitive, { AxiosRequestConfig, AxiosError } from 'axios'

const axios = AxiosPrimitive.create({
  baseURL: ENVIRONMENT.BASE_API_URL,
  withCredentials: false
})

axios.interceptors.request.use(
  (config) => {
    const { getItem } = useLocalStorage()
    const token = getItem('auth-token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Fallback automático para segundo servidor
axios.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean }

    const isNetworkError = !error.response // Timeout, conexão recusada etc.
    const hasNotRetriedYet = !originalRequest._retry

    if (isNetworkError && hasNotRetriedYet) {
      originalRequest._retry = true
      originalRequest.baseURL = ENVIRONMENT.LOAD_BALANCER_URL
      try {
        return await axios(originalRequest)
      } catch (fallbackError) {
        return Promise.reject(fallbackError)
      }
    }

    return Promise.reject(error)
  }
)
  
export default axios
