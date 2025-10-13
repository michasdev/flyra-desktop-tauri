import { useAlert } from '@shared/hooks/useAlert'

/**
 * Componente wrapper para escutar alertas globalmente
 */
export function AlertListener() {
  useAlert()
  return null // Este componente não renderiza nada, apenas escuta alertas
}
