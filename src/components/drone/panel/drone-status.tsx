import { Activity, Battery, Cpu, MemoryStickIcon as Memory, Signal } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { type TDroneStatus } from '@/pages/drone/drone-page'
import { formatTime } from '@/lib/utils'
import { useEffect, useState } from 'react'
export default function DroneStatus() {
  const [droneData, setDroneData] = useState<TDroneStatus>({
      name: 'Drone-X1',
      status: 'online',
      lastConnection: new Date(),
      cpuUsage: 42,
      ramUsage: 68,
      batteryLevel: 76,
      signalStrength: 85
    })
  
    // Update drone data periodically to simulate real-time updates
    useEffect(() => {
      const interval = setInterval(() => {
        setDroneData((prev) => ({
          ...prev,
          lastConnection: new Date(),
          cpuUsage: Math.floor(Math.random() * 30) + 30,
          ramUsage: Math.floor(Math.random() * 40) + 50,
          batteryLevel: Math.max(prev.batteryLevel - Math.floor(Math.random() * 2), 0),
          signalStrength: Math.floor(Math.random() * 20) + 75
        }))
      }, 5000)
      
      return () => clearInterval(interval)
    }, [])

  return (
    <div className="w-full flex-1">
      <Card className="card-gradient">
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
                <Battery className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Nível da Bateria</span>
              </div>
              <span className="text-sm font-medium">{droneData.batteryLevel}%</span>
            </div>
            <Progress
              value={droneData.batteryLevel}
              className="h-2 bg-muted"
              indicatorClassName={`${
                droneData.batteryLevel < 20
                  ? 'bg-red-500'
                  : droneData.batteryLevel < 50
                    ? 'bg-yellow-500'
                    : 'bg-green-500'
              }`}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Signal className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Potência do Sinal</span>
              </div>
              <span className="text-sm font-medium">{droneData.signalStrength}%</span>
            </div>
            <Progress
              value={droneData.signalStrength}
              className="h-2 bg-muted"
              indicatorClassName={`${
                droneData.signalStrength < 40
                  ? 'bg-red-500'
                  : droneData.signalStrength < 70
                    ? 'bg-yellow-500'
                    : 'bg-green-500'
              }`}
            />
          </div>

          <div className="rounded-lg border border-primary/40 [background-size:20px_20px] [background-image:radial-gradient(hsl(var(--muted))_1px,transparent_1px)] p-4">
            <h3 className="mb-2 text-sm font-medium">Logs do Sistema</h3>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-start gap-2">
                <Activity className="h-3 w-3 text-green-500 mt-0.5" />
                <span>{formatTime(new Date(Date.now() - 10000))}: Drone Ativo</span>
              </div>
              <div className="flex items-start gap-2">
                <Activity className="h-3 w-3 text-blue-500 mt-0.5" />
                <span>
                  {formatTime(new Date(Date.now() - 30000))}: Iniciando Inteligência Artificial
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Activity className="h-3 w-3 text-yellow-500 mt-0.5" />
                <span>{formatTime(new Date(Date.now() - 60000))}: Ativando Sensores</span>
              </div>
              <div className="flex items-start gap-2">
                <Activity className="h-3 w-3 text-green-500 mt-0.5" />
                <span>{formatTime(new Date(Date.now() - 120000))}: Iniciando Sistema</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-primary/40 [background-size:20px_20px] [background-image:radial-gradient(hsl(var(--muted))_1px,transparent_1px)] p-4">
              <div className="text-center">
                <div className="text-xs text-muted-foreground">Altitude</div>
                <div className="text-xl font-bold">120m</div>
              </div>
            </div>
            <div className="rounded-lg border border-primary/40 [background-size:20px_20px] [background-image:radial-gradient(hsl(var(--muted))_1px,transparent_1px)] p-4">
              <div className="text-center">
                <div className="text-xs text-muted-foreground">Velocidade</div>
                <div className="text-xl font-bold">15m/s</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
