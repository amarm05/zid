import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, useMapEvents } from 'react-leaflet'
import { Link, useSearchParams } from 'react-router-dom'
import { useLanguage } from './language.jsx'
import 'leaflet/dist/leaflet.css'

function ClickHandler({ onPick }) {
  useMapEvents({ click: e => onPick(e.latlng) })
  return null
}

function Focus({ target, markers }) {
  const map = useMap()
  useEffect(() => {
    if (!target) return
    map.setView([target.latitude, target.longitude], 16, { animate: false })
    markers.current[target.key]?.openPopup()
  }, [target?.key])
  return null
}

export default function Map({ spots, picked, onPick }) {
  const { t } = useLanguage()
  const [params] = useSearchParams()
  const [walls, setWalls] = useState([])
  const markers = useRef({})

  useEffect(() => {
    fetch('/api/walls').then(r => r.json()).then(setWalls)
  }, [])

  const items = [
    ...spots.map(s => ({ ...s, key: `spot-${s.id}` })),
    ...walls.map(w => ({ ...w, key: `wall-${w.id}`, isWall: true })),
  ]
  const wanted = params.get('wall') ? `wall-${params.get('wall')}` : `spot-${params.get('spot')}`
  const target = items.find(i => i.key === wanted)

  return (
    <MapContainer center={[44.0, 17.8]} zoom={8} className="h-[600px] w-full">
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
      {items.map(i => (
        <CircleMarker key={i.key} center={[i.latitude, i.longitude]} radius={10}
          pathOptions={{ color: i.isWall ? 'orange' : '#3388ff' }}
          bubblingMouseEvents={false} ref={m => { markers.current[i.key] = m }}>
          <Popup>
            <strong>{i.title}</strong>
            {i.image_url && <img src={i.image_url} alt={i.title} width="200" />}
            {i.isWall
              ? <Link to="/walls">{t.walls} →</Link>
              : <Link to={`/gallery?art=${i.id}`}>{t.showMore} →</Link>}
          </Popup>
        </CircleMarker>
      ))}
      <Focus target={target} markers={markers} />
      <ClickHandler onPick={onPick} />
      {picked && <CircleMarker center={picked} radius={10} pathOptions={{ color: 'deeppink' }} />}
    </MapContainer>
  )
}