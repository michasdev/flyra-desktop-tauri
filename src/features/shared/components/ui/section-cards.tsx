import { TrendingDownIcon, TrendingUpIcon } from 'lucide-react'

import { Badge } from '@shared/components/ui/badge'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@shared/components/ui/card'

export function SectionCards() {
  return (
    <div className="flex min-w-full md:max-w-[calc(100vw-var(--sidebar-width))] gap-2 px-0 overflow-x-auto overflow-y-visible *:data-[slot=card]:shadow-xs *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card md:gap-4">
      <Card className="card-gradient mb-5 min-w-[280px] !shadow-lg flex-1 flex-shrink-0">
        <CardHeader className="relative">
          <CardDescription>Incêndios Detectados</CardDescription>
          <CardTitle className="@[250px]/card:text-3xl text-2xl font-semibold tabular-nums">
            240
          </CardTitle>
          <div className="absolute right-4 top-4">
            <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
              <TrendingUpIcon className="size-3" />
              +12.5%
            </Badge>
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Tendência de alta este mês <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">Incêndios detectados nos ultimos 6 meses</div>
        </CardFooter>
      </Card>
      <Card className="card-gradient mb-5 min-w-[280px] !shadow-lg max-w-full flex-1 flex-shrink-0">
        <CardHeader className="relative">
          <CardDescription>Prevenção de Incêndios</CardDescription>
          <CardTitle className="@[250px]/card:text-3xl text-2xl font-semibold tabular-nums">
            156
          </CardTitle>
          <div className="absolute right-4 top-4">
            <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
              <TrendingUpIcon className="size-3" />
              +50%
            </Badge>
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Alta de 20% neste periodo <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">Possiveis pontos de incêndio detectados</div>
        </CardFooter>
      </Card>
      <Card className="card-gradient mb-5 min-w-[280px] !shadow-lg max-w-full flex-1 flex-shrink-0">
        <CardHeader className="relative">
          <CardDescription>Incêndios combatidos </CardDescription>
          <CardTitle className="@[250px]/card:text-3xl text-2xl font-semibold tabular-nums">
            240
          </CardTitle>
          <div className="absolute right-4 top-4">
            <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
              <TrendingUpIcon className="size-3" />
              +12.5%
            </Badge>
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Alta efetividade da equipe <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">Incêndios combatidos com ajuda da Flyra</div>
        </CardFooter>
      </Card>
      <Card className="card-gradient mb-5 min-w-[280px] !shadow-lg max-w-full flex-1 flex-shrink-0">
        <CardHeader className="relative">
          <CardDescription>Áreas Afetadas</CardDescription>
          <CardTitle className="@[250px]/card:text-3xl text-2xl font-semibold tabular-nums">
            -48%
          </CardTitle>
          <div className="absolute right-4 top-4">
            <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
              <TrendingDownIcon className="size-3" />
              -48%
            </Badge>
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Previsão de baixa <TrendingDownIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">Regiões afetadas pelas queimas</div>
        </CardFooter>
      </Card>
    </div>
  )
}
