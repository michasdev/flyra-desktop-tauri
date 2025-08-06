import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@shared/components/ui/sidebar'
import { LucideIcon, WifiOff } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export function NavDrones({
  items
}: {
  items: {
    name: string
    url: string
    disabled?: boolean
    icon: LucideIcon
  }[]
}) {
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Drones</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton asChild>
              <NavLink to={item.url} aria-disabled={item.disabled ?? false}>
                <item.icon />
                <span>{item.name}</span>
                {item.disabled && <div className='ml-auto'><WifiOff className='size-4 text-red-500'/></div>}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
