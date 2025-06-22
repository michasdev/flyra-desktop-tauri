import { ChartAreaInteractive } from '@/components/ui/chart-area-interactive'
import { DataTable } from '@/components/ui/data-table'
import { SectionCards } from '@/components/ui/section-cards'
import data from './data.json'
export default function Page() {
  return (
          <div className="@container/main flex flex-1 flex-col gap-2 min-w-full md:max-w-[calc(100vw-var(--sidebar-width))]">
            <div className="flex flex-col gap-4 py-3 md:gap-6 md:py-6">
              <SectionCards />
              <div className="px-0 md:px-4 lg:px-6">
                <ChartAreaInteractive />
              </div>
              <DataTable data={data} />
            </div>
          </div>
  )
}
