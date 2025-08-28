  import { useEffect, useRef, useState } from 'react'
  
  export function useVideoStream(wsUrl: string) {
    const [isOnline, setIsOnline] = useState(false)
    const [imageSrc, setImageSrc] = useState<string | null>(null)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)
  
    const socketRef = useRef<WebSocket | null>(null)
    const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null)
    const lastFrameRef = useRef<number>(Date.now())
    const isUnmountingRef = useRef(false)
  
    const connect = () => {
      // Fecha conexão anterior
      if (socketRef.current) {
        try {
          socketRef.current.onopen = null
          socketRef.current.onmessage = null
          socketRef.current.onerror = null
          socketRef.current.onclose = null
          socketRef.current.close()
        } catch {}
      }
  
      const socket = new WebSocket(wsUrl)
      socketRef.current = socket
  
      socket.onopen = () => {
        if (isUnmountingRef.current) {
          socket.close()
          return
        }
  
        setIsOnline(true)
        setErrorMessage(null)
        console.log('[WebSocket] Conectado')
      }
  
      socket.onmessage = (event) => {
        const base64 = event.data
        setImageSrc(`data:image/jpeg;base64,${base64}`)
        lastFrameRef.current = Date.now()
        if (!isOnline) setIsOnline(true)
      }
  
      socket.onerror = (err) => {
        console.error('[WebSocket] Erro:', err)
        setErrorMessage('Erro de conexão')
      }
  
      socket.onclose = (event) => {
        console.warn(`[WebSocket] Conexão encerrada: ${event.code} - ${event.reason}`)
        setIsOnline(false)
  
        if (!isUnmountingRef.current) {
          if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current)
          reconnectTimeoutRef.current = setTimeout(() => {
            console.log('[WebSocket] Tentando reconectar...')
            connect()
          }, 3000)
        }
      }
    }
  
    useEffect(() => {
      isUnmountingRef.current = false
      connect()
  
      const watchdog = setInterval(() => {
        const diff = Date.now() - lastFrameRef.current
        if (diff > 8000 && isOnline) {
          console.warn('[WebSocket] Sem frames há 8s. Reiniciando conexão...')
          setIsOnline(false)
          connect()
        }
      }, 5000)
  
      return () => {
        isUnmountingRef.current = true
        clearInterval(watchdog)
        if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current)
        if (socketRef.current) socketRef.current.close(1000, 'Componente desmontado')
      }
    }, [wsUrl])
  
    return { imageSrc, isOnline, errorMessage }
  }
