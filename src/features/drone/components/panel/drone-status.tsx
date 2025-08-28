import { Activity, Cpu, MemoryStickIcon as Memory, Signal, Thermometer } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@shared/components/ui/card'
import { Progress } from '@shared/components/ui/progress'
import { type TDroneStatus } from '@drone/pages/drone-page'
import { useEffect, useState } from 'react'
import { useBroadcast } from '@drone/hooks/useBroadcast'
import { TBME280Data, TStatusData } from '@shared/constants/types'

const baseDroneData = {
    name: 'Drone-X1',
    status: 'online',
    lastConnection: new Date(),
    cpuUsage: 0,
    ramUsage: 0,
    cpuTemp: 0,
    signalStrength: 0,
    normalizedSignal: 0,
}

export default function DroneStatus() {
  const { data } = useBroadcast(['bme280', 'status'])
  const [droneData, setDroneData] = useState<TDroneStatus>(baseDroneData)
  
  const [bme280, setBme280] = useState<TBME280Data>({
    humidity: 0,
    temperature: 0,
    pressure: 0
  })
  
  
  useEffect(() => {
    const statusData: TStatusData | undefined = (Array.isArray(data.status) ? data.status[0] : data.status)
    const bme280Data: TBME280Data | undefined = (Array.isArray(data.bme280) ? data.bme280[0] : data.bme280)
    setDroneData((prev) => ({
      ...prev,
      cpuUsage: statusData?.cpuUsage || 0,
      ramUsage: statusData?.ramUsage || 0,
      signalStrength: statusData?.wifiSignal || 0,
      normalizedSignal: Math.max(0, 100 + (statusData?.wifiSignal || 0)),
      cpuTemp: statusData?.cpuTemp || 0,
    }))
    
    setBme280({
      humidity: parseFloat((bme280Data?.humidity || 0).toFixed(2)),
      temperature: parseFloat((bme280Data?.temperature || 0).toFixed(2)),
      pressure: parseFloat((bme280Data?.pressure || 0).toFixed(2)),
    })
  }, [data])

  return (
    <div className="w-full flex-1">
      <Card className="bg-transparent border-none shadow-none">
        <CardHeader>
          <CardTitle>Estatísticas do Drone</CardTitle>
          <CardDescription className="text-muted-foreground">
            Métricas de desempenho e status em tempo real.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Uso de CPU</span>
              </div>
              <span className="text-sm font-medium">{droneData.cpuUsage}%</span>
            </div>
            <Progress
              value={droneData.cpuUsage}
              className="h-2 bg-muted"
              indicatorClassName={`${droneData.cpuUsage > 80 ? 'bg-red-500' : 'bg-blue-500'}`}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Memory className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Uso da Memória RAM</span>
              </div>
              <span className="text-sm font-medium">{droneData.ramUsage}%</span>
            </div>
            <Progress
              value={droneData.ramUsage}
              className="h-2 bg-muted"
              indicatorClassName={`${droneData.ramUsage > 80 ? 'bg-red-500' : 'bg-blue-500'}`}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Temperatura da CPU</span>
              </div>
              <span className="text-sm font-medium">{droneData.cpuTemp}C˚</span>
            </div>
            <Progress
              value={droneData.cpuTemp}
              className="h-2 bg-muted"
              indicatorClassName={`${
                droneData.cpuTemp > 90
                  ? 'bg-red-500'
                  : droneData.cpuTemp > 80
                    ? 'bg-yellow-500'
                    : 'bg-primary'
              }`}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Signal className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Potência do Sinal</span>
              </div>
              <span className="text-sm font-medium">{droneData.normalizedSignal < 40
                ? 'Ruim'
                : droneData.normalizedSignal < 70
                  ? 'Médio'
                  : 'Bom'}</span>
            </div>
            <Progress
              value={droneData.normalizedSignal}
              className="h-2 bg-muted"
              indicatorClassName={`${
                droneData.normalizedSignal < 40
                  ? 'bg-red-500'
                  : droneData.normalizedSignal < 70
                    ? 'bg-yellow-500'
                    : 'bg-green-500'
              }`}
            />
          </div>

          <div className="rounded-lg border border-primary dark:border-primary/40 [background-size:20px_20px] [background-image:radial-gradient(hsl(var(--muted))_1px,transparent_1px)] p-4">
            <h3 className="mb-2 text-sm font-medium">Logs do Sistema</h3>
            <div className="space-y-2 text-xs text-muted-foreground"> 
              <div className="flex items-start gap-2">
                <Activity className="h-3 w-3 text-green-500 mt-0.5" />
                <span>[DRONE LOG]: Iniciando Sistema</span>
              </div>
              <div className="flex items-start gap-2">
                <Activity className="h-3 w-3 text-yellow-500 mt-0.5" />
                <span>[DRONE LOG]: Ativando Sensores</span>
              </div>
              <div className="flex items-start gap-2">
                <Activity className="h-3 w-3 text-blue-500 mt-0.5" />
                <span>
                  [DRONE LOG]: Iniciando Inteligência Artificial
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Activity className="h-3 w-3 text-green-500 mt-0.5" />
                <span>[DRONE LOG]: Drone Ativo</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-primary dark:border-primary/40 [background-size:20px_20px] [background-image:radial-gradient(hsl(var(--muted))_1px,transparent_1px)] p-4">
              <div className="text-center">
                <div className="text-xs text-muted-foreground">Temperatura</div>
                <div className="text-xl font-bold">{bme280.temperature}C˚</div>
              </div>
            </div>
            <div className="rounded-lg border border-primary dark:border-primary/40 [background-size:20px_20px] [background-image:radial-gradient(hsl(var(--muted))_1px,transparent_1px)] p-4">
              <div className="text-center">
                <div className="text-xs text-muted-foreground">Umidade do Ar</div>
                <div className="text-xl font-bold">{bme280.humidity}%</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
