import { HomeIcon } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@shared/components/ui/breadcrumb"
import { Separator } from '@shared/components/ui/separator'
import { SidebarTrigger } from '@shared/components/ui/sidebar'
import { useIsMobile } from "@shared/hooks/misc/use-mobile"
export function SiteHeader({ page, children }: { page?: string; children?: React.ReactNode }) {
  const isMobile = useIsMobile()
  return (
    <header className="px-4 lg:gap-2 lg:px-6 group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-12 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear justify-between">
      <div className="flex w-full items-center gap-1">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-4" />
        {!isMobile && <BreadcrumbHeader items={(page || '').split('>')} />}
      </div>
      {children ? <>{children}</> : null}
    </header>
  )
}

export function BreadcrumbHeader({ items }: { items: string[] }) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, i) => (
          <>
            {i !== (items.length - 1) && <>
              <BreadcrumbItem>
                <BreadcrumbLink>
                  {item}
                </BreadcrumbLink>
              </BreadcrumbItem >
              <BreadcrumbSeparator> / </BreadcrumbSeparator>
            </>}
            {i === (items.length - 1) && <BreadcrumbItem>
              <BreadcrumbPage>
                {item}
              </BreadcrumbPage>
            </BreadcrumbItem >}
          </>
        ))}
      </BreadcrumbList>
    </Breadcrumb >
  )
}
