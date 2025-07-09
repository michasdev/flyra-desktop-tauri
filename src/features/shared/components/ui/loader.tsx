import { cn } from '@shared/lib/utils'
import { Loader as Ldr } from 'lucide-react'

export default function Loader({
 className
}: { className?: string}) {
  return <Ldr className={cn("animate-spin", className)} />
}
