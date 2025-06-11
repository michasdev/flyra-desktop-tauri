import { useEffect, useRef, useState } from 'react'
import maplibregl, { StyleSpecification } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { fetch } from '@tauri-apps/plugin-http'

export default function DroneMap() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<maplibregl.Map | null>(null)
  const [style, setStyle] = useState<StyleSpecification | null>(null)

  useEffect(() => {
    fetch('https://basemaps.cartocdn.com/gl/positron-gl-style/style.json', {
      method: 'GET'
    })
      .then((response: any) => {
        console.log(response)
        return response.data
      })
      .then((data) => setStyle(data as StyleSpecification))
  }, [])

  useEffect(() => { 
    if (map.current || !mapContainer.current || !style) return

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style,
      center: [-0.09, 51.505],
      zoom: 13
    })

    return () => map.current?.remove()
  }, [style])

  return <div ref={mapContainer} style={{ width: '100%', height: '500px' }} />
}
