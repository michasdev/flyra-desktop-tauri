import { AppSidebar } from '@/components/dashboard/core/app-sidebar'
import { SiteHeader } from '@/components/ui/site-header'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import DroneVideoWrapper from '@/components/drone/video/wrapper'
import { useState, useEffect } from 'react'
import ComponentsStatus from '@/components/drone/panel/components-status'
import { Wifi } from 'lucide-react'
import { formatTime } from '@/lib/utils'
import DroneStatus from '@/components/drone/panel/drone-status'
import DroneMap from '@/components/drone/panel/map'
export type TDroneStatus = {
  name: string
  status: string
  lastConnection: Date
  cpuUsage: number
  ramUsage: number
  batteryLevel: number
  signalStrength: number
}
export default function DronePage() {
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
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset className="">
        <SiteHeader page="Drone 1">
          <div className="flex flex-row text-muted-foreground gap-3 w-full justify-end">
            <div className="flex flex-row text-green-500 gap-2 justify-end">
              <span className="text-sm font-medium">Conectado</span>
              <Wifi className="size-5" />
            </div>
            <span className="text-sm border-l border-border pl-3">
              Última atualização: {formatTime(droneData.lastConnection)}
            </span>
          </div>
        </SiteHeader>
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2 max-w-6xl mx-auto">
            <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6 w-full">
                <div className="flex w-full flex-col gap-6">
                  <DroneVideoWrapper />
                  <ComponentsStatus />
                  <DroneMap />
                </div>
            </div>
          </div>
        </div>
      </SidebarInset>
      <div className="w-[--sidebar-width+200px] p-2 pl-0 h-full">
        <DroneStatus droneData={droneData}/>
      </div>
    </SidebarProvider>
  )
}
