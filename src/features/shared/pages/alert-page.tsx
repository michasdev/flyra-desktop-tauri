import { useQueryState } from 'nuqs'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@shared/components/ui/card'
import { Button } from '@shared/components/ui/button'
import { Badge } from '@shared/components/ui/badge'
import { useAlert } from '@shared/hooks/useAlert'
import { TAlertData } from '@shared/constants/types'
import { CheckCircle, XCircle, Clock, Calendar, User, AlertTriangle } from 'lucide-react'

export default function AlertPage() {
  const navigate = useNavigate()
  const { getStoredAlerts, updateAlertStatus } = useAlert()
  const [timeParam] = useQueryState('time')
  const [typeParam] = useQueryState('type')
  
  const [alert, setAlert] = useState<TAlertData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!timeParam || !typeParam) {
      setLoading(false)
      return
    }

    try {
      const alertTime = new Date(timeParam)
      const alerts = getStoredAlerts()
      
      const foundAlert = alerts.find(alert => {
        const alertTimeObj = alert.time instanceof Date ? alert.time : new Date(alert.time)
        return alertTimeObj.getTime() === alertTime.getTime() && alert.type === typeParam
      })

      setAlert(foundAlert || null)
    } catch (error) {
      console.error('Erro ao buscar alerta:', error)
      setAlert(null)
    } finally {
      setLoading(false)
    }
  }, [timeParam, typeParam, getStoredAlerts])

  const handleApprove = () => {
    if (!alert || !timeParam || !typeParam) return

    try {
      const alertTime = new Date(timeParam)
      updateAlertStatus(alertTime, typeParam, { approved: true, inReview: false })
      
      setAlert(prev => prev ? { ...prev, approved: true, inReview: false } : null)
      toast.success('Alerta aprovado com sucesso!')
    } catch (error) {
      console.error('Erro ao aprovar alerta:', error)
      toast.error('Erro ao aprovar alerta')
    }
  }

  const handleReject = () => {
    if (!alert || !timeParam || !typeParam) return

    try {
      const alertTime = new Date(timeParam)
      updateAlertStatus(alertTime, typeParam, { approved: false, inReview: false })
      
      setAlert(prev => prev ? { ...prev, approved: false, inReview: false } : null)
      toast.success('Alerta rejeitado com sucesso!')
    } catch (error) {
      console.error('Erro ao rejeitar alerta:', error)
      toast.error('Erro ao rejeitar alerta')
    }
  }

  const getStatusBadge = () => {
    if (!alert) return null

    if (alert.inReview) {
      return <Badge variant="secondary" className="flex items-center gap-1"><Clock className="w-3 h-3" />Aguardando Análise</Badge>
    }
    
    if (alert.approved) {
      return <Badge variant="default" className="flex items-center gap-1"><CheckCircle className="w-3 h-3" />Aprovado</Badge>
    }
    
    return <Badge variant="destructive" className="flex items-center gap-1"><XCircle className="w-3 h-3" />Rejeitado</Badge>
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'Fire':
        return 'Fogo'
      case 'Smoke':
        return 'Fumaça'
      case 'Fire+Smoke':
        return 'Fogo e Fumaça'
      default:
        return type
    }
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date)
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Carregando alerta...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!alert) {
    return (
        <div className="h-full flex w-full justify-center">
      <div className="@container/main flex flex-1 flex-col gap-2 max-w-2xl h-full">
        <div className="flex flex-col flex-1 gap-4 p-0 md:gap-6 md:p-6 w-full justify-center items-center">
      <div className="container mx-auto p-6">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Alerta não encontrado
            </CardTitle>
            <CardDescription>
              O alerta solicitado não foi encontrado no sistema.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate(-1)} variant="outline">
              Voltar
            </Button>
          </CardContent>
        </Card>
      </div></div></div></div>
    )
  }

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Detalhes do Alerta</h1>
            <p className="text-muted-foreground">Análise e aprovação de alerta de segurança</p>
          </div>
          {getStatusBadge()}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Imagem do Alerta */}
          <Card>
            <CardHeader>
              <CardTitle>Imagem do Alerta</CardTitle>
              <CardDescription>Captura realizada no momento da detecção</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground/25">
                <div className="text-center">
                  <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground font-medium">Imagem Indisponível</p>
                  <p className="text-sm text-muted-foreground">A imagem não está disponível no momento</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Informações do Alerta */}
          <Card>
            <CardHeader>
              <CardTitle>Informações do Alerta</CardTitle>
              <CardDescription>Detalhes sobre o evento detectado</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Data do Alerta</p>
                  <p className="text-sm text-muted-foreground">{formatDate(alert.time)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <AlertTriangle className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Tipo do Alerta</p>
                  <p className="text-sm text-muted-foreground">{getTypeLabel(alert.type)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Aprovador</p>
                  <p className="text-sm text-muted-foreground">Michel Freitas</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Status</p>
                  <div className="mt-1">
                    {getStatusBadge()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Ações */}
        {alert.inReview && (
          <Card>
            <CardHeader>
              <CardTitle>Ações</CardTitle>
              <CardDescription>Decida sobre a aprovação deste alerta</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Button 
                  onClick={handleApprove}
                  className="flex items-center gap-2"
                  size="lg"
                >
                  <CheckCircle className="w-4 h-4" />
                  Aprovar
                </Button>
                <Button 
                  onClick={handleReject}
                  variant="destructive"
                  className="flex items-center gap-2"
                  size="lg"
                >
                  <XCircle className="w-4 h-4" />
                  Reprovar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Botão Voltar */}
        <div className="flex justify-start">
          <Button onClick={() => navigate(-1)} variant="outline">
            Voltar
          </Button>
        </div>
      </div>
    </div>
  )
}
