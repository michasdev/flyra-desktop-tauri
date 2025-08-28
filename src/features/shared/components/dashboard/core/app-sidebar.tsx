import * as React from 'react'

import { NavMain } from '@shared/components/dashboard/core/nav-main'
import { NavOthers } from '@shared/components/dashboard/core/nav-others'
import { NavUser } from '@shared/components/dashboard/core/nav-user'
import { TeamSwitcher } from '@shared/components/dashboard/core/team-switcher'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail
} from '@shared/components/ui/sidebar'
import {
  AlertCircle,
  ArrowRightCircle,
  Cloud,
  Drone,
  Eye,
  HelpCircle,
  History,
  Home,
  Bot,
  Globe
} from 'lucide-react'

import { NavDrones } from '@shared/components/dashboard/core/nav-drones'

const data = {
  user: {
    name: 'Michel Freitas',
    email: 'contato@michelfreitas.com',
    avatar: '/'
  },
  teams: [
    {
      name: 'Jaraguá',
      logo: ArrowRightCircle,
      org: 'Corpo de Bombeiros'
    },
    {
      name: 'Pirituba',
      logo: ArrowRightCircle,
      org: 'Corpo de Bombeiros'
    },
    {
      name: 'Amazonas',
      logo: ArrowRightCircle,
      org: 'Corpo de Bombeiros'
    }
  ],
  navMain: [
    {
      title: 'Visão Geral',
      url: '/home',
      icon: Home
    },
    {
      title: 'Histórico e Relatórios',
      url: 'x',
      icon: History
    },
    {
      title: 'Alertas',
      url: 'x',
      icon: AlertCircle
    },
    {
      title: 'Condições Climáticas',
      url: 'x',
      icon: Cloud
    }
  ],
  drones: [
    {
      name: 'Visão Global',
      url: '/x',
      icon: Eye
    },
    {
      name: 'Drone 1',
      icon: Drone,
      url: '/drone'
    },
    {
      icon: Drone,
      name: 'Drone 2',
      url: '/unknown',
      disabled: true,
    },
    {
      icon: Drone,
      name: 'Drone 3',
      url: '/unknown',
      disabled: true,
    }
  ],
  projects: [
    {
      name: 'Suporte',
      url: 'x',
      icon: Bot
    },
    {
      name: 'FAQ',
      url: 'x',
      icon: HelpCircle
    },
    {
      name: 'Website',
      url: 'x',
      icon: Globe
    }
  ]
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDrones items={data.drones} />
        <NavOthers items={data.projects}  />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
