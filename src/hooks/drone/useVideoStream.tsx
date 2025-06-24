import { useRef, useState } from 'react'

export function useVideoStream(url: string) {
  const [isOnline, setIsOnline] = useState(true)
  const imgRef = useRef<HTMLImageElement>(null)
  const reconnectRef = useRef<NodeJS.Timeout | null>(null)
  
  const reconnect = () => {
    if (imgRef.current) {
      // Força recarregamento do stream quebrado
      imgRef.current.src = `${url}?t=${Date.now()}`
    }
  }

  const handleFrameLoad = () => {
    if (!isOnline) setIsOnline(true)
  }

  const handleError = () => {
    setIsOnline(false)
    // tenta reconectar em 5s
    if (!reconnectRef.current) {
      reconnectRef.current = setTimeout(() => {
        reconnect()
        reconnectRef.current = null
      }, 5000)
    }
  }

  return { imgRef, isOnline, handleFrameLoad, handleError }
}
