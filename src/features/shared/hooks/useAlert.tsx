import { useEffect } from 'react'
import { toast } from 'sonner'
import { useBroadcast } from '@drone/hooks/useBroadcast'
import { TAlertData } from '../constants/types'

// Chave para armazenar alertas no localStorage
const ALERTS_STORAGE_KEY = 'flyra-alerts'

// Função para obter alertas do localStorage
const getStoredAlerts = (): TAlertData[] => {
  try {
    const stored = localStorage.getItem(ALERTS_STORAGE_KEY)
    if (!stored) return []
    
    const parsed = JSON.parse(stored)
    // Converte strings de time de volta para Date e adiciona campos padrão se não existirem
    return parsed.map((alert: any) => ({
      ...alert,
      time: new Date(alert.time),
      approved: alert.approved ?? false,
      inReview: alert.inReview ?? true
    }))
  } catch (error) {
    console.error('Erro ao recuperar alertas do localStorage:', error)
    return []
  }
}

// Função para verificar se um alerta já existe
const isAlertDuplicate = (newAlert: TAlertData, existingAlerts: TAlertData[]): boolean => {
  // Garante que newAlert.time seja um objeto Date
  const newAlertTime = newAlert.time instanceof Date ? newAlert.time : new Date(newAlert.time)
  
  return existingAlerts.some(existingAlert => 
    existingAlert.time.getTime() === newAlertTime.getTime() &&
    existingAlert.type === newAlert.type
  )
}

// Função para salvar alertas no localStorage (evita duplicatas)
const saveAlertToStorage = (alert: TAlertData) => {
  try {
    const existingAlerts = getStoredAlerts()
    
    // Adiciona os campos padrão se não existirem
    const alertWithDefaults = {
      ...alert,
      approved: alert.approved ?? false,
      inReview: alert.inReview ?? true
    }
    
    // Verifica se o alerta já existe
    if (!isAlertDuplicate(alertWithDefaults, existingAlerts)) {
      const updatedAlerts = [...existingAlerts, alertWithDefaults]
      localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(updatedAlerts))
    }
  } catch (error) {
    console.error('Erro ao salvar alerta no localStorage:', error)
  }
}

// Função para atualizar o status de aprovação e revisão de um alerta
const updateAlertStatus = (alertTime: Date, alertType: string, updates: { approved?: boolean; inReview?: boolean }) => {
  try {
    const existingAlerts = getStoredAlerts()
    const updatedAlerts = existingAlerts.map(alert => {
      const alertTimeObj = alert.time instanceof Date ? alert.time : new Date(alert.time)
      if (alertTimeObj.getTime() === alertTime.getTime() && alert.type === alertType) {
        return { ...alert, ...updates }
      }
      return alert
    })
    localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(updatedAlerts))
  } catch (error) {
    console.error('Erro ao atualizar status do alerta:', error)
  }
}

/**
 * Hook para escutar eventos de alerta e mostrar toast de warning
 */
export function useAlert() {
  const { data: alertData } = useBroadcast('alert')

  useEffect(() => {
    if (alertData) {
      // Se alertData é um array (múltiplos drones), pega o último alerta
      const alerts = Array.isArray(alertData) ? alertData : [alertData]
      
      // Processa cada novo alerta
      alerts.forEach((alert: any) => {
        if (alert && alert.alert) {
          const finalAlert: TAlertData = alert.alert[0]
          
          // Salva o alerta no localStorage
          saveAlertToStorage(finalAlert)
          
          // Verifica se o alerta tem menos de 30 segundos
          const alertTime = new Date(finalAlert.time)
          const currentTime = new Date()
          const timeDifference = currentTime.getTime() - alertTime.getTime()
          const thirtySecondsInMs = 30 * 1000
          
          if (timeDifference < thirtySecondsInMs) {
            toast.warning('Alerta recebido', {
              duration: 10000,
              action: {
                label: 'Ver alerta',
                onClick: () => {
                  // Redireciona para a página de alerta com os parâmetros necessários
                  const alertTime = finalAlert.time instanceof Date ? finalAlert.time : new Date(finalAlert.time)
                  const timeParam = alertTime.toISOString()
                  const typeParam = finalAlert.type
                  
                  window.location.href = `/alert?time=${encodeURIComponent(timeParam)}&type=${encodeURIComponent(typeParam)}`
                }
              }
            })
          }
        }
      })
    }
  }, [alertData])

  return { 
    alertData,
    getStoredAlerts,
    updateAlertStatus
  }
}
