import { ENVIRONMENT } from '@shared/constants/environment'
import { io, Socket } from 'socket.io-client'

const PRIMARY_URL = ENVIRONMENT.BASE_API_URL.replace('/api', '')
const FALLBACK_URL = (ENVIRONMENT.LOAD_BALANCER_URL || PRIMARY_URL).replace('/api', '')

let socket: Socket
let attempts = 0
const MAX_PRIMARY_ATTEMPTS = 10
let isUsingFallback = false

function createSocket(url: string): Socket {
  return io(url, {
    transports: ['websocket'],
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
  })
}

function attachListeners(currentUrl: string) {
  socket.on('connect', () => {
    console.log(`[Socket] Conectado a ${currentUrl}:`, socket.id)
  })

  socket.on('connect_error', () => {
    attempts++
    console.warn(`[Socket] Tentativa de conexão #${attempts} falhou em ${currentUrl}`)

    if (!isUsingFallback && attempts >= MAX_PRIMARY_ATTEMPTS) {
      console.warn('[Socket] Máximo de tentativas alcançado. Alternando para fallback...')

      socket.off() // remove todos os listeners
      socket.disconnect()

      isUsingFallback = true
      attempts = 0
      socket = createSocket(FALLBACK_URL)
      attachListeners(FALLBACK_URL)
      socket.connect()
    }
  })
}

// Inicia com o primário
socket = createSocket(PRIMARY_URL)
attachListeners(PRIMARY_URL)
socket.connect()

export default socket
