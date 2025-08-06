import { ChartAreaInteractive } from '@shared/components/ui/chart-area-interactive'
import { DataTable } from '@shared/components/ui/data-table'
import { SectionCards } from '@shared/components/ui/section-cards'
import data from './data.json'
export default function Page() {
  return (
  <div className="flex w-full justify-center">
    <div className="@container/main flex flex-1 flex-col gap-2 max-lg:max-w-screen overflow-hidden max-w-6xl">
      <div className="flex flex-col flex-1 p-0 md:p-6 w-full">
        {/* <PanelLoader /> */}
        <div className="flex w-full flex-1 flex-col">
          <div className="px-0 md:px-4 lg:px-6 overflow-hidden">
            <SectionCards />
          </div>
          <div className="flex flex-col w-full gap-6">
            <div className="px-0 md:px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <DataTable data={data} />
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}
