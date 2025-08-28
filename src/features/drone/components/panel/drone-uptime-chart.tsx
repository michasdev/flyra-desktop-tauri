'use client'

import * as React from 'react'
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@shared/components/ui/card'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from '@shared/components/ui/chart'
import { useMemo } from 'react'

export const description = 'An interactive bar chart'

const chartData = [
  { date: '2025-05-31', uptime: 100 },
  { date: '2025-06-01', uptime: 100 },
  { date: '2025-06-02', uptime: 100 },
  { date: '2025-06-03', uptime: 100 },
  { date: '2025-06-04', uptime: 100 },
  { date: '2025-06-05', uptime: 10 },
  { date: '2025-06-06', uptime: 100 },
  { date: '2025-06-07', uptime: 100 },
  { date: '2025-06-08', uptime: 100 },
  { date: '2025-06-09', uptime: 100 },
  { date: '2025-06-10', uptime: 100 },
  { date: '2025-06-11', uptime: 100 },
  { date: '2025-06-12', uptime: 100 },
  { date: '2025-06-13', uptime: 100 },
  { date: '2025-06-14', uptime: 100 },
  { date: '2025-06-15', uptime: 100 },
  { date: '2025-06-16', uptime: 100 },
  { date: '2025-06-17', uptime: 100 },
  { date: '2025-06-18', uptime: 100 },
  { date: '2025-06-19', uptime: 100 },
  { date: '2025-06-20', uptime: 100 },
  { date: '2025-06-21', uptime: 100 },
  { date: '2025-06-22', uptime: 100 },
  { date: '2025-06-23', uptime: 100 },
  { date: '2025-06-24', uptime: 100 },
  { date: '2025-06-25', uptime: 100 },
  { date: '2025-06-26', uptime: 100 },
  { date: '2025-06-27', uptime: 100 },
  { date: '2025-06-28', uptime: 100 },
  { date: '2025-06-29', uptime: 100 },
  { date: '2025-06-30', uptime: 100 }
]

const chartConfig = {
  uptime: {
    label: 'Tempo Online',
    color: 'hsl(var(--primary))'
  }
} satisfies ChartConfig

export function DroneUptimeChart() {
  const [activeChart, setActiveChart] = React.useState<keyof typeof chartConfig>('uptime')
  const total = useMemo(() => {
    const uptimeSum = chartData.reduce((acc, value) => acc + value.uptime, 0)
    const averageUptime = (uptimeSum / chartData.length).toFixed(2).replace('.0', '')
    return averageUptime + '%'
  }, [])

  return (
    <Card className="py-0 card-gradient-inverse">
      <CardHeader className="flex flex-col items-stretch !p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:!py-0">
          <CardTitle>Tempo de Atividade</CardTitle>
          <CardDescription>Uptime (tempo online) no último mês.</CardDescription>
        </div>
        <div className="flex">
          {['uptime'].map((key) => {
            const chart = key as keyof typeof chartConfig
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="relative z-30 flex flex-1 flex-col justify-center gap-1  px-6 py-4 text-left sm:-8 sm:py-6"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-muted-foreground text-xs">{chartConfig[chart].label}</span>
                <span className="text-lg leading-none font-bold sm:text-3xl">{total}</span>
              </button>
            )
          })}
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12
            }}
          >
            <CartesianGrid vertical={false} />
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
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="uptime"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString('pt-BR', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })
                  }}
                />
              }
            />
            <Bar dataKey={activeChart} fill={`var(--color-uptime)`} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
