import { useEffect, useRef } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ENVIRONMENT } from '@/constants/environment'

export default function DroneMap() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<maplibregl.Map | null>(null)

  useEffect(() => {
    if (map.current || !mapContainer.current) return

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/satellite/style.json?key=${ENVIRONMENT.MAPTILER_KEY}`,
      center: [-46.633, -23.5505], // São Paulo
      zoom: 17,
      maxZoom: 17
    })
  }, [])

  return (
    <Card className="card-gradient-inverse">
      <CardHeader>
        <CardTitle>Localização do Drone</CardTitle>
        <CardDescription className="text-muted-foreground">
          Veja a localização do drone em tempo real.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div ref={mapContainer} className="rounded-md" style={{ width: '100%', height: '400px' }} />
      </CardContent>
    </Card>
  )
}
