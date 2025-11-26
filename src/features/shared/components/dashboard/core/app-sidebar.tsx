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
import { AlertCircle, Cloud, Drone, Eye, HelpCircle, History, Home, Bot, Globe, ShieldUser} from 'lucide-react'

import { NavDrones } from '@shared/components/dashboard/core/nav-drones'
import { useTeamStore } from '@team/stores/team.store'
import { userStore } from '@user/stores/user.store'
import { NavTeams } from './nav-teams'

const { user: _user } = userStore.getState()

const data = {
  user: {
    name: _user.name,
    email: _user.email,
    avatar: '/'
  },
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
  teams: [
    {
      name: 'Equipes',
      url: '/team',
      icon: ShieldUser
    },
  ],
  projects: [
    {
      name: 'Suporte',
      url: 'https://flyra.tech/contact',
      icon: Bot
    },
    {
      name: 'FAQ',
      url: 'https://flyra.tech/faq',
      icon: HelpCircle
    },
    {
      name: 'Website',
      url: 'https://flyra.tech',
      icon: Globe
    }
  ]
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { teams } = useTeamStore()

  const mappedTeams = teams.map(team => ({
    name: team.name,
    org: team.organizationName ?? '',
    // precisei omitir o logo porque não é um react component
  }))
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={mappedTeams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDrones items={data.drones} />
        {_user.role === 'ORG_ADMIN' || _user.role === 'SYSTEM_ADMIN' ? <NavTeams items={data.teams} /> : null}
        <NavOthers items={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
