import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle, Camera, Thermometer, Droplets, MapPin } from 'lucide-react'

export default function ComponentsStatus() {
  return (
    <Card className="card-gradient">
      <CardHeader className="pb-2">
        <CardTitle>Status dos Componentes</CardTitle>
        <CardDescription className="text-muted-foreground">
          Verifique o status dos componentes do drone em tempo real.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {/* Smoke Sensor */}
          <div className="flex flex-col items-center rounded-lg border border-primary/40 p-3">
            <div className="mb-2 rounded-full bg-muted p-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
            </div>
            <h3 className="text-xs text-center font-medium">Sensor de Fumaça</h3>
            <div className="mt-auto flex flex-col items-center gap-1">
              <span className="mt-1 text-center text-xs text-green-500">Online</span>
              <span className="mt-auto text-center text-xs text-muted-foreground">0 Detecções</span>
            </div>
          </div>

          {/* Main Camera */}
          <div className="flex flex-col items-center rounded-lg border border-primary/40 p-3">
            <div className="mb-2 rounded-full bg-muted p-2">
              <Camera className="h-5 w-5 text-blue-500" />
            </div>
            <h3 className="text-sm text-center font-medium">Câmera Principal</h3>
            <div className="mt-auto flex flex-col items-center gap-1">
              <span className="mt-1 text-center text-xs text-green-500">Gravando</span>
              <span className="mt-auto text-center text-xs text-muted-foreground">
                720p @ 30fps
              </span>
            </div>
          </div>

          {/* Thermal Camera */}
          <div className="flex flex-col items-center rounded-lg border border-primary/40 p-3">
            <div className="mb-2 rounded-full bg-muted p-2">
              <Camera className="h-5 w-5 text-red-500" />
            </div>
            <h3 className="text-sm text-center font-medium">Câmera Térmica</h3>
            <div className="mt-auto flex flex-col items-center gap-1">
              <span className="mt-1 text-center text-xs text-green-500">Online</span>
              <span className="mt-auto text-center text-xs text-muted-foreground">
                -10°C à 120°C
              </span>
            </div>
          </div>

          {/* Humidity & Temperature */}
          <div className="flex flex-col items-center rounded-lg border border-primary/40 p-3">
            <div className="mb-2 rounded-full bg-muted p-2">
              <div className="relative">
                <Thermometer className="h-5 w-5 text-red-400" />
                <Droplets className="absolute -right-1 -top-1 h-3 w-3 text-blue-400" />
              </div>
            </div>
            <h3 className="text-xs text-center font-medium">Temperatura e Umidade</h3>
            <div className="mt-auto flex flex-col items-center gap-1">
              <span className="text-center text-xs text-green-500">Online</span>
              <span className="text-center text-xs text-muted-foreground">28°C / 65%</span>
            </div>
          </div>

          {/* GPS Module */}
          <div className="flex flex-col items-center rounded-lg border border-primary/40 p-3">
            <div className="mb-2 rounded-full bg-muted p-2">
              <MapPin className="h-5 w-5 text-green-500" />
            </div>
            <h3 className="text-sm text-center font-medium">Módulo GPS</h3>
            <div className="mt-auto flex flex-col items-center gap-1">
              <span className="mt-1 text-center text-xs text-green-500">Alta Precisão</span>
              <span className="mt-auto text-center text-xs text-muted-foreground">NEO-6M</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
