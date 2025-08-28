import { Outlet, useLocation } from 'react-router-dom'
import { AppSidebar } from '@shared/components/dashboard/core/app-sidebar'
import { SidebarInset, SidebarProvider } from '@shared/components/ui/sidebar'
import { SiteHeader } from '@shared/components/ui/site-header'
import DroneStatus from '@drone/components/panel/drone-status'
import ComponentsStatus from '@drone/components/panel/components-status'
import { useIsMobile } from '@shared/hooks/misc/use-mobile'
import { Status, StatusIndicator, StatusLabel } from '@shared/components/ui/status'
import { ThemeSwitcher } from '@shared/components/ui/theme-switcher'
import Navbar from '@shared/components/dashboard/navbar'
interface IRouteName {
  [key: string]: string
}
const routeName: IRouteName = {
  '/home': 'Plataforma>Visão Geral',
  '/drone': 'Drones>Drone 01>Gerenciar Drone',
  '/user-settings': 'Usuário>Configurações da Conta',
  '/unknown': 'Drone Desconhecido'
}

export default function DashboardLayout() {
  const { pathname }: { pathname: keyof typeof routeName } = useLocation()
  const isMobile = useIsMobile()
  return (
<>
  
      <SidebarProvider>
        <AppSidebar variant="inset" />
        <SidebarInset>
          <SiteHeader page={routeName[pathname]}>
            {pathname.includes('drone') && (
              <div className="flex flex-row text-muted-foreground gap-3 md:w-full justify-end text-nowrap">
                <Status status="online">
                  <StatusIndicator />
                  <StatusLabel />
                </Status>
                <Status status="connecting">
                  <StatusIndicator />
                  <StatusLabel />
                </Status>
              </div>
            )}
            {!pathname.includes('drone') && <ThemeSwitcher />}
          </SiteHeader>
          <div className="flex flex-1 flex-col gap-4 p-2 max-md:px-4">
            <Outlet />
            {pathname.includes('drone') && isMobile && (
              <div className="flex flex-col gap-4 pl-0 h-full">
                <DroneStatus />
                <ComponentsStatus />
              </div>
            )}
          </div>
        </SidebarInset>
        {pathname.includes('drone') && !isMobile && (
          <div className="max-w-[var(--sidebar-width)+100px] xl:max-w-fit flex flex-col gap-4 h-full">
            <DroneStatus />
            <ComponentsStatus />
          </div>
        )}
      </SidebarProvider>
      {isMobile && <Navbar/>}
</>
  )
}
