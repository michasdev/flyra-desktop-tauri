import * as React from 'react'
import { ChevronsUpDown, Plus } from 'lucide-react'
import miniFlyraLogo from '@assets/logos/logo-mini-80x80.png'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger
} from '@shared/components/ui/dropdown-menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from '@shared/components/ui/sidebar'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@shared/components/ui/dialog'
import CreateTeamForm from '@team/components/create-team-form'
import { ArrowRightCircle } from 'lucide-react'

type Team = {
  name: string
  logo?: React.ElementType
  org: string
}

export function TeamSwitcher({ teams }: { teams: Team[] }) {
  const { isMobile } = useSidebar()
  const [activeTeam, setActiveTeam] = React.useState(teams[0])
  const [open, setOpen] = React.useState(false)

  if (!activeTeam) {
    return null
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="flex aspect-square size-8 items-center justify-center">
                <img src={miniFlyraLogo} className="size-8" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{activeTeam.name}</span>
                <span className="truncate text-xs">{activeTeam.org}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            align="start"
            side={isMobile ? 'bottom' : 'right'}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              Equipes Regionais
            </DropdownMenuLabel>
            {teams.map((team, index) => (
              <DropdownMenuItem
                key={team.name}
                onClick={() => setActiveTeam(team)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center rounded-sm border">
                  {team.logo && <team.logo className="size-4 shrink-0" />}
                  {!team.logo && <ArrowRightCircle className="size-4 shrink-0" />}
                </div>
                {team.name}
                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <Dialog open={open} onOpenChange={setOpen}>
              <DropdownMenuItem className="gap-2 p-2 flex-1 w-full" asChild>
                <DialogTrigger>
                  <div className="flex size-6 items-center justify-center rounded-full border p-1">
                    <Plus className="size-4 shrink-0" />
                  </div>
                  Adicionar Equipe
                  <DropdownMenuShortcut>⌘{teams.length + 1}</DropdownMenuShortcut>
                </DialogTrigger>
              </DropdownMenuItem>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Adicionar Equipe</DialogTitle>
                </DialogHeader>
                <CreateTeamForm onCreated={() => setOpen(false)} />
              </DialogContent>
            </Dialog>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
