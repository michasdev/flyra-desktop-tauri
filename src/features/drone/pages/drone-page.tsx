import DroneVideoWrapper from '@drone/components/video/wrapper'
import DroneMap from '@drone/components/panel/map'
import { DroneUptimeChart } from '@drone/components/panel/drone-uptime-chart'
import { Suspense } from 'react'
import Loader from '@shared/components/ui/loader'
import { ScrollArea, ScrollBar } from "@shared/components/ui/scroll-area"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@shared/components/ui/tabs"
import {
  BoxIcon,
  HouseIcon,
  PanelsTopLeftIcon,
} from "lucide-react"

export type TDroneStatus = {
  name: string
  status: string
  lastConnection: Date
  cpuUsage: number
  ramUsage: number
  cpuTemp: number
  signalStrength: number
  normalizedSignal: number
}
export default function DronePage() {
  return (
    <div className="flex w-full justify-center">
      <div className="@container/main flex flex-1 flex-col gap-2 max-w-5xl">

        <div className="flex flex-col flex-1 gap-4 p-0 md:gap-6 md:p-6 w-full">
          {/* <PanelLoader /> */}
          <div className="flex w-full flex-1 flex-col gap-3 md:gap-6">

            <Tabs defaultValue="tab-1" className='flex-wrap'>
              <ScrollArea>
                <TabsList className="mb-3 flex-wrap h-auto justify-start ">
                  <TabsTrigger value="tab-1">
                    <HouseIcon
                      className="-ms-0.5 me-1.5 opacity-60"
                      size={16}
                      aria-hidden="true"
                    />
                    Câmeras
                  </TabsTrigger>
                  <TabsTrigger value="tab-2" className="group">
                    <PanelsTopLeftIcon
                      className="-ms-0.5 me-1.5 opacity-60"
                      size={16}
                      aria-hidden="true"
                    />
                    Localização
                  </TabsTrigger>
                  <TabsTrigger value="tab-3" className="group">
                    <BoxIcon
                      className="-ms-0.5 me-1.5 opacity-60"
                      size={16}
                      aria-hidden="true"
                    />
                    Tempo de Atividade
                  </TabsTrigger>
                </TabsList>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>

              <TabsContent value="tab-1">
                <DroneVideoWrapper />
              </TabsContent>
              <TabsContent value="tab-2">
                <Suspense fallback={<Loader />}>
                  <DroneMap />
                </Suspense>
              </TabsContent>
              <TabsContent value="tab-3">
                <DroneUptimeChart />
              </TabsContent>
              <TabsContent value="tab-4">
                <p className="text-muted-foreground pt-1 text-center text-xs">
                  Content for Tab 4
                </p>
              </TabsContent>
              <TabsContent value="tab-5">
                <p className="text-muted-foreground pt-1 text-center text-xs">
                  Content for Tab 5
                </p>
              </TabsContent>
              <TabsContent value="tab-6">
                <p className="text-muted-foreground pt-1 text-center text-xs">
                  Content for Tab 6
                </p>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
