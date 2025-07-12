import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@shared/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@shared/components/ui/tabs'
import DroneLiveVideo from '@drone/components/video/live'
import DroneLiveVideoThermal from './thermal'
export default function DroneVideoWrapper() {
  return (
    <Card className="card-gradient max-md:sticky max-md:top-2 max-md:z-40">
      <CardHeader className="pb-2">
        <CardTitle>Câmeras em Tempo Real</CardTitle>
        <CardDescription className="text-muted-foreground">
          Visualize as câmeras do drone em tempo real.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="main" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="main">Câmera Principal</TabsTrigger>
            <TabsTrigger value="thermal">Câmera Térmica</TabsTrigger>
          </TabsList>
          <TabsContent value="main" className="mt-4">
            <DroneLiveVideo show={true} />
          </TabsContent>
          <TabsContent value="thermal" className="mt-4">
            <DroneLiveVideoThermal />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
