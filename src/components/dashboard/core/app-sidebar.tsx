import * as React from 'react'
import {
  AudioWaveform,
  BookOpen,
  Bot,
  CloudAlert,
  Command,
  ExternalLink,
  Frame,
  GalleryVerticalEnd,
  SquareTerminal
} from 'lucide-react'

import { NavMain } from '@/components/dashboard/core/nav-main'
import { NavProjects } from '@/components/dashboard/core/nav-projects'
import { NavUser } from '@/components/dashboard/core/nav-user'
import { TeamSwitcher } from '@/components/dashboard/core/team-switcher'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail
} from '@/components/ui/sidebar'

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
      logo: GalleryVerticalEnd,
      org: 'Corpo de Bombeiros'
    },
    {
      name: 'Pirituba',
      logo: AudioWaveform,
      org: 'Corpo de Bombeiros'
    },
    {
      name: 'Amazonas',
      logo: Command,
      org: 'Corpo de Bombeiros'
    }
  ],
  navMain: [
    {
      title: 'Início',
      url: '#',
      icon: Frame,
      isActive: true,
      items: [
        {
          title: 'Visão Geral',
          url: '/'
        },
        {
          title: 'Histórico e Relatórios',
          url: '#'
        },
        {
          title: 'Alertas',
          url: '#'
        }
      ]
    },
    {
      title: 'Drones',
      url: '#',
      icon: SquareTerminal,
      items: [
        {
          title: 'Drone 1',
          url: '/drone'
        },
        {
          title: 'Drone 2',
          url: '#'
        },
        {
          title: 'Drone 3',
          url: '#'
        }
      ]
    },
    {
      title: 'Condições Climáticas',
      url: '#',
      icon: CloudAlert
    }
  ],
  projects: [
    {
      name: 'Suporte',
      url: '#',
      icon: Bot
    },
    {
      name: 'FAQ',
      url: '#',
      icon: BookOpen
    },
    {
      name: 'Website',
      url: '#',
      icon: ExternalLink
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
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
