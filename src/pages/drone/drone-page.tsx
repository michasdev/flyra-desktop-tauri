import { AppSidebar } from '@/components/dashboard/core/app-sidebar'
import { SiteHeader } from '@/components/ui/site-header'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import DroneVideoWrapper from '@/components/drone/video/wrapper'
import ComponentsStatus from '@/components/drone/panel/components-status'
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
  return (
    <div className='flex w-full justify-center'>
      <div className="@container/main flex flex-1 flex-col gap-2 max-w-6xl">
        <div className="flex flex-col flex-1 gap-4 p-4 md:gap-6 md:p-6 w-full">
          <div className="flex w-full flex-1 flex-col gap-6">
            <DroneVideoWrapper />
            <DroneMap />
          </div>
        </div>
      </div>
    </div>
  )
}
