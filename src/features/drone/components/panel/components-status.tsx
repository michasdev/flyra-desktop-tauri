import { Badge } from '@shared/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@shared/components/ui/card'
import { AlertTriangle, Camera, Thermometer, Droplets, MapPin } from 'lucide-react'

export default function ComponentsStatus() {
  return (
    <Card className="bg-transparent border-none shadow-none">
      <CardHeader className="pb-2">
        <CardTitle>Status dos Componentes</CardTitle>
        <CardDescription className="text-muted-foreground">
          Verifique o status dos componentes em tempo real.
        </CardDescription>
      </CardHeader>
      <CardContent className='pt-4'>
        <div className="flex w-auto flex-col gap-2">
          {/* Smoke Sensor */}
          <div className="flex flex-row justify-between items-center rounded-lg border border-primary dark:border-primary/40 p-3">
            <div className="flex flex-row items-center gap-3">
              <div className="rounded-full bg-muted p-2">
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
              </div>
              <div className="mt-auto flex flex-col items-start">
                <h3 className="text-sm md:text-md font-bold">Sensor de Fumaça</h3>
                <span className="mt-auto text-xs md:text-sm text-muted-foreground">0 Detecções</span>
              </div>
            </div>
            <Badge variant={'outline'} className="mt-1 text-xs border-green-400/50 text-green-500">
              Online
            </Badge>
          </div>

          {/* Main Camera */}
          {/* Main Camera */}
          <div className="flex flex-row justify-between items-center rounded-lg border border-primary dark:border-primary/40 p-3">
            <div className="flex flex-row items-center gap-3">
              <div className="rounded-full bg-muted p-2">
                <Camera className="h-5 w-5 text-blue-500" />
              </div>
              <div className="flex flex-col items-start">
                <h3 className="text-sm lg:text-md font-bold">Câmera Principal</h3>
                <span className="text-xs lg:text-sm text-muted-foreground">720p @ 30fps</span>
              </div>
            </div>
            <Badge variant={'outline'} className="text-xs border-green-400/50 text-green-500">
              Gravando
            </Badge>
          </div>

          {/* Thermal Camera */}
          <div className="flex flex-row justify-between items-center rounded-lg border border-primary dark:border-primary/40 p-3">
            <div className="flex flex-row items-center gap-3">
              <div className="rounded-full bg-muted p-2">
                <Camera className="h-5 w-5 text-red-500" />
              </div>
              <div className="flex flex-col items-start">
                <h3 className="text-sm lg:text-md font-bold">Câmera Térmica</h3>
                <span className="text-xs lg:text-sm text-muted-foreground">-10°C à 120°C</span>
              </div>
            </div>
            <Badge variant={'outline'} className="text-xs border-green-400/50 text-green-500">
              Online
            </Badge>
          </div>

          {/* Humidity & Temperature */}
          <div className="flex flex-row justify-between items-center rounded-lg border border-primary dark:border-primary/40 p-3">
            <div className="flex flex-row items-center gap-3">
              <div className="rounded-full bg-muted p-2">
                <div className="relative">
                  <Thermometer className="h-5 w-5 text-red-400" />
                  <Droplets className="absolute -right-1 -top-1 h-3 w-3 text-blue-400" />
                </div>
              </div>
              <div className="flex flex-col items-start">
                <h3 className="text-sm lg:text-md font-bold">Temperatura e Umidade</h3>
                <span className="text-xs lg:text-sm text-muted-foreground">28°C / 65%</span>
              </div>
            </div>
            <Badge variant={'outline'} className="text-xs border-green-400/50 text-green-500">
              Online
            </Badge>
          </div>

          {/* GPS Module */}
          <div className="flex flex-row justify-between items-center rounded-lg border border-primary dark:border-primary/40 p-3">
            <div className="flex flex-row items-center gap-3">
              <div className="rounded-full bg-muted p-2">
                <MapPin className="h-5 w-5 text-green-500" />
              </div>
              <div className="flex flex-col items-start">
                <h3 className="text-sm lg:text-md font-bold">Módulo GPS</h3>
                <span className="text-xs lg:text-sm text-muted-foreground">NEO-6M</span>
              </div>
            </div>
            <Badge variant={'outline'} className="text-xs border-green-400/50 text-green-500">
              Alta Precisão
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
