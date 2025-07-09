import { ENVIRONMENT } from '@shared/constants/environment'
import { io, Socket } from 'socket.io-client'

const socket: Socket = io(ENVIRONMENT.BASE_API_URL.replace('/api', ''), {
  transports: ['websocket'],
  autoConnect: false,
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
})

socket.on('connect', () => {
  console.log('Socket connected', socket.id)
})

export default socket
