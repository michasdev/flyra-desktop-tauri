import * as React from 'react'

import { NavMain } from '@/components/dashboard/core/nav-main'
import { NavOthers } from '@/components/dashboard/core/nav-others'
import { NavUser } from '@/components/dashboard/core/nav-user'
import { TeamSwitcher } from '@/components/dashboard/core/team-switcher'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail
} from '@/components/ui/sidebar'
import {
  IconAlertCircle,
  IconArrowBadgeRightFilled,
  IconCloud,
  IconDrone,
  IconEye,
  IconHelp,
  IconHistory,
  IconHome,
  IconMessageChatbot,
  IconWorld
} from '@tabler/icons-react'
import { NavDrones } from '@/components/dashboard/core/nav-drones'

// This is sample data.
const data = {
  user: {
    name: 'Michel Freitas',
    email: 'contato@michelfreitas.com',
    avatar: '/'
  },
  teams: [
    {
      name: 'Jaraguá',
      logo: IconArrowBadgeRightFilled,
      org: 'Corpo de Bombeiros'
    },
    {
      name: 'Pirituba',
      logo: IconArrowBadgeRightFilled,
      org: 'Corpo de Bombeiros'
    },
    {
      name: 'Amazonas',
      logo: IconArrowBadgeRightFilled,
      org: 'Corpo de Bombeiros'
    }
  ],
  navMain: [
    {
      title: 'Visão Geral',
      url: '/home',
      icon: IconHome,
      isActive: true
    },
    {
      title: 'Histórico e Relatórios',
      url: 'x',
      icon: IconHistory
    },
    {
      title: 'Alertas',
      url: 'x',
      icon: IconAlertCircle
    },
    {
      title: 'Condições Climáticas',
      url: 'x',
      icon: IconCloud
    }
  ],
  drones: [
    {
      name: 'Visão Global',
      url: '/x',
      icon: IconEye
    },
    {
      name: 'Drone 1',
      icon: IconDrone,
      url: '/drone'
    },
    {
      icon: IconDrone,
      name: 'Drone 2',
      url: 'x'
    },
    {
      icon: IconDrone,
      name: 'Drone 3',
      url: 'x'
    }
  ],
  projects: [
    {
      name: 'Suporte',
      url: 'x',
      icon: IconMessageChatbot
    },
    {
      name: 'FAQ',
      url: 'x',
      icon: IconHelp
    },
    {
      name: 'Website',
      url: 'x',
      icon: IconWorld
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
