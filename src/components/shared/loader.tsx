import { cn } from '@/lib/utils'
import { IconLoader } from '@tabler/icons-react'

export default function Loader({
 className
}: { className?: string}) {
  return <IconLoader className={cn("animate-spin", className)} />
}
