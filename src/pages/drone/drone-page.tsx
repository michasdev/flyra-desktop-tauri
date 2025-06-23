import DroneVideoWrapper from '@/components/drone/video/wrapper'
import DroneMap from '@/components/drone/panel/map'
import { DroneUptimeChart } from '@/components/drone/panel/drone-uptime-chart'
import { Suspense } from 'react'
import Loader from '@/components/shared/loader'
import { PanelLoader } from '@/components/drone/panel/panel-loader'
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
    <div className="flex w-full justify-center">
      <div className="@container/main flex flex-1 flex-col gap-2 max-w-6xl">
        <div className="flex flex-col flex-1 gap-4 p-0 md:gap-6 md:p-6 w-full">
          {/* <PanelLoader /> */}
          <div className="flex w-full flex-1 flex-col gap-3 md:gap-6">
            <DroneVideoWrapper />
            <Suspense fallback={<Loader/>}>
              <DroneMap />
            </Suspense>
            <DroneUptimeChart />
          </div>
        </div>
      </div>
    </div>
  )
}
