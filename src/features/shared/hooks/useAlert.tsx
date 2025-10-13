import { useEffect } from 'react'
import { toast } from 'sonner'
import { useBroadcast } from '@drone/hooks/useBroadcast'

/**
 * Hook para escutar eventos de alerta e mostrar toast de warning
 */
export function useAlert() {
  const { data: alertData } = useBroadcast('alert')

  useEffect(() => {
    if (alertData) {
      // Se alertData é um array (múltiplos drones), pega o último alerta
      const alerts = Array.isArray(alertData) ? alertData : [alertData]
      
      // Mostra toast para cada novo alerta
      alerts.forEach((alert) => {
        if (alert) {
          toast.warning('Alerta recebido')
        }
      })
    }
  }, [alertData])

  return { alertData }
}
