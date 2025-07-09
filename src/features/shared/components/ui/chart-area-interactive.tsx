'use client'

import * as React from 'react'
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'

import { useIsMobile } from '@shared/hooks/misc/use-mobile'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@shared/components/ui/card'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from '@shared/components/ui/chart'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@shared/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@shared/components/ui/toggle-group'
const chartData = [
  { date: '2024-04-01', prevented: 222, detected: 150 },
  { date: '2024-04-02', prevented: 97, detected: 180 },
  { date: '2024-04-03', prevented: 167, detected: 120 },
  { date: '2024-04-04', prevented: 242, detected: 260 },
  { date: '2024-04-05', prevented: 373, detected: 290 },
  { date: '2024-04-06', prevented: 301, detected: 340 },
  { date: '2024-04-07', prevented: 245, detected: 180 },
  { date: '2024-04-08', prevented: 409, detected: 320 },
  { date: '2024-04-09', prevented: 59, detected: 110 },
  { date: '2024-04-10', prevented: 261, detected: 190 },
  { date: '2024-04-11', prevented: 327, detected: 350 },
  { date: '2024-04-12', prevented: 292, detected: 210 },
  { date: '2024-04-13', prevented: 342, detected: 380 },
  { date: '2024-04-14', prevented: 137, detected: 220 },
  { date: '2024-04-15', prevented: 120, detected: 170 },
  { date: '2024-04-16', prevented: 138, detected: 190 },
  { date: '2024-04-17', prevented: 446, detected: 360 },
  { date: '2024-04-18', prevented: 364, detected: 410 },
  { date: '2024-04-19', prevented: 243, detected: 180 },
  { date: '2024-04-20', prevented: 89, detected: 150 },
  { date: '2024-04-21', prevented: 137, detected: 200 },
  { date: '2024-04-22', prevented: 224, detected: 170 },
  { date: '2024-04-23', prevented: 138, detected: 230 },
  { date: '2024-04-24', prevented: 387, detected: 290 },
  { date: '2024-04-25', prevented: 215, detected: 250 },
  { date: '2024-04-26', prevented: 75, detected: 130 },
  { date: '2024-04-27', prevented: 383, detected: 420 },
  { date: '2024-04-28', prevented: 122, detected: 180 },
  { date: '2024-04-29', prevented: 315, detected: 240 },
  { date: '2024-04-30', prevented: 454, detected: 380 },
  { date: '2024-05-01', prevented: 165, detected: 220 },
  { date: '2024-05-02', prevented: 293, detected: 310 },
  { date: '2024-05-03', prevented: 247, detected: 190 },
  { date: '2024-05-04', prevented: 385, detected: 420 },
  { date: '2024-05-05', prevented: 481, detected: 390 },
  { date: '2024-05-06', prevented: 498, detected: 520 },
  { date: '2024-05-07', prevented: 388, detected: 300 },
  { date: '2024-05-08', prevented: 149, detected: 210 },
  { date: '2024-05-09', prevented: 227, detected: 180 },
  { date: '2024-05-10', prevented: 293, detected: 330 },
  { date: '2024-05-11', prevented: 335, detected: 270 },
  { date: '2024-05-12', prevented: 197, detected: 240 },
  { date: '2024-05-13', prevented: 197, detected: 160 },
  { date: '2024-05-14', prevented: 448, detected: 490 },
  { date: '2024-05-15', prevented: 473, detected: 380 },
  { date: '2024-05-16', prevented: 338, detected: 400 },
  { date: '2024-05-17', prevented: 499, detected: 420 },
  { date: '2024-05-18', prevented: 315, detected: 350 },
  { date: '2024-05-19', prevented: 235, detected: 180 },
  { date: '2024-05-20', prevented: 177, detected: 230 },
  { date: '2024-05-21', prevented: 82, detected: 140 },
  { date: '2024-05-22', prevented: 81, detected: 120 },
  { date: '2024-05-23', prevented: 252, detected: 290 },
  { date: '2024-05-24', prevented: 294, detected: 220 },
  { date: '2024-05-25', prevented: 201, detected: 250 },
  { date: '2024-05-26', prevented: 213, detected: 170 },
  { date: '2024-05-27', prevented: 420, detected: 460 },
  { date: '2024-05-28', prevented: 233, detected: 190 },
  { date: '2024-05-29', prevented: 78, detected: 130 },
  { date: '2024-05-30', prevented: 340, detected: 280 },
  { date: '2024-05-31', prevented: 178, detected: 230 },
  { date: '2024-06-01', prevented: 178, detected: 200 },
  { date: '2024-06-02', prevented: 470, detected: 410 },
  { date: '2024-06-03', prevented: 103, detected: 160 },
  { date: '2024-06-04', prevented: 439, detected: 380 },
  { date: '2024-06-05', prevented: 88, detected: 140 },
  { date: '2024-06-06', prevented: 294, detected: 250 },
  { date: '2024-06-07', prevented: 323, detected: 370 },
  { date: '2024-06-08', prevented: 385, detected: 320 },
  { date: '2024-06-09', prevented: 438, detected: 480 },
  { date: '2024-06-10', prevented: 155, detected: 200 },
  { date: '2024-06-11', prevented: 92, detected: 150 },
  { date: '2024-06-12', prevented: 492, detected: 420 },
  { date: '2024-06-13', prevented: 81, detected: 130 },
  { date: '2024-06-14', prevented: 426, detected: 380 },
  { date: '2024-06-15', prevented: 307, detected: 350 },
  { date: '2024-06-16', prevented: 371, detected: 310 },
  { date: '2024-06-17', prevented: 475, detected: 520 },
  { date: '2024-06-18', prevented: 107, detected: 170 },
  { date: '2024-06-19', prevented: 341, detected: 290 },
  { date: '2024-06-20', prevented: 408, detected: 450 },
  { date: '2024-06-21', prevented: 169, detected: 210 },
  { date: '2024-06-22', prevented: 317, detected: 270 },
  { date: '2024-06-23', prevented: 480, detected: 530 },
  { date: '2024-06-24', prevented: 132, detected: 180 },
  { date: '2024-06-25', prevented: 141, detected: 190 },
  { date: '2024-06-26', prevented: 434, detected: 380 },
  { date: '2024-06-27', prevented: 448, detected: 490 },
  { date: '2024-06-28', prevented: 149, detected: 200 },
  { date: '2024-06-29', prevented: 103, detected: 160 },
  { date: '2024-06-30', prevented: 446, detected: 400 }
]

const chartConfig = {
  visitors: {
    label: 'Visitors'
  },
  prevented: {
    label: 'Previnidos',
    color: 'hsl(var(--chart-1))'
  },
  detected: {
    label: 'Detectados',
    color: 'hsl(var(--chart-2))'
  }
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const isMobile = useIsMobile()
  const [timeRange, setTimeRange] = React.useState('30d')

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange('7d')
    }
  }, [isMobile])

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date('2024-06-30')
    let daysToSubtract = 90
    if (timeRange === '30d') {
      daysToSubtract = 30
    } else if (timeRange === '7d') {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  return (
    <Card className="card-gradient">
      <CardHeader className="relative">
        <CardTitle>Estatísticas de Incêndios</CardTitle>
        <CardDescription>
          <span className="@[540px]/card:block hidden">Para os últimos 3 meses</span>
          <span className="@[540px]/card:hidden">Últimos 3 meses</span>
        </CardDescription>
        <div className="absolute right-4 top-9 min-[440px]:top-4">
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={setTimeRange}
            variant="outline"
            className="@[767px]/card:flex hidden"
          >
            <ToggleGroupItem value="90d" className="h-8 px-2.5">
              Últimos 3 meses
            </ToggleGroupItem>
            <ToggleGroupItem value="30d" className="h-8 px-2.5">
              Últimos 30 dias
            </ToggleGroupItem>
            <ToggleGroupItem value="7d" className="h-8 px-2.5">
              Últimos 7 dias
            </ToggleGroupItem>
          </ToggleGroup>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="@[767px]/card:hidden flex w-40" aria-label="Select a value">
              <SelectValue placeholder="Últimos 3 meses" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                Últimos 3 meses
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                Últimos 30 dias
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                Últimos 7 dias
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-prevented)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="var(--color-prevented)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-detected)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-detected)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="hsl(var(--muted))" vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString('pt-BR', {
                  month: 'short',
                  day: 'numeric'
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString('pt-BR', {
                      month: 'short',
                      day: 'numeric'
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="prevented"
              type="natural"
              fill="url(#fillMobile)"
              stroke="var(--color-prevented)"
              stackId="a"
            />
            <Area
              dataKey="detected"
              type="natural"
              fill="url(#fillDesktop)"
              stroke="var(--color-detected)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
