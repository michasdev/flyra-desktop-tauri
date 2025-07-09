import { useEffect, useRef } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@shared/components/ui/card'
import { ENVIRONMENT } from '@shared/constants/environment'

export default function DroneMap() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<maplibregl.Map | null>(null)

  useEffect(() => {
    if (map.current || !mapContainer.current) return

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/satellite/style.json?key=${ENVIRONMENT.MAPTILER_KEY}`,
      center: [-46.725676, -23.441852], // São Paulo
      zoom: 17,
      maxZoom: 17
    })
    
    new maplibregl.Marker({ color: '#4b8bff' }) // você pode customizar com um ícone também
        .setLngLat([-46.725676, -23.441852])
        .addTo(map.current)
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
