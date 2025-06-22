import { Outlet, useLocation } from 'react-router-dom'
import { AppSidebar } from '@/components/dashboard/core/app-sidebar'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { SiteHeader } from '@/components/ui/site-header'
import { IconWifi } from '@tabler/icons-react'
import DroneStatus from '@/components/drone/panel/drone-status'
import ComponentsStatus from '@/components/drone/panel/components-status'
import { useIsMobile } from '@/hooks/use-mobile'

interface IRouteName {
  [key: string]: string
}
const routeName: IRouteName = {
  '/home': 'Visão Geral',
  '/drone': 'Gerenciar Drone'
}

export default function DashboardLayout() {
  const { pathname }: { pathname: keyof typeof routeName } = useLocation()
  const isMobile = useIsMobile()

  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader page={routeName[pathname]}>
          {pathname.includes('drone') && (
            <div className="flex flex-row text-muted-foreground gap-3 md:w-full justify-end">
              <div className="flex flex-row text-green-500 gap-2 justify-end items-center">
                <span className="text-sm font-medium">Conectado</span>
                <IconWifi className="size-5" />
              </div>
              {!isMobile && <span className="text-xs border-l border-border pl-3 xl:text-sm">
                Última atualização: agora{/*formatTime(droneData.lastConnection)*/}
              </span>}
            </div>
          )}
        </SiteHeader>
        <div className="flex flex-1 flex-col gap-4 p-2 max-md:px-4">
          <Outlet />
          {pathname.includes('drone') && isMobile && (
            <div className="flex flex-col gap-4 p-2 pl-0 h-full">
              <DroneStatus />
              <ComponentsStatus />
            </div>
          )}
        </div>
      </SidebarInset>
      {pathname.includes('drone') && !isMobile && (
        <div className="max-w-[var(--sidebar-width)+100px] xl:max-w-fit flex flex-col gap-4 p-2 pl-0 h-full">
          <DroneStatus />
          <ComponentsStatus />
        </div>
      )}
    </SidebarProvider>
  )
}