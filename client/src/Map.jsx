import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, useMapEvents } from 'react-leaflet'
import { Link, useSearchParams } from 'react-router-dom'
import { useLanguage } from './language.jsx'
import 'leaflet/dist/leaflet.css'

function ClickHandler({ onPick }) {
  useMapEvents({ click: e => onPick(e.latlng) })
  return null
}

function Focus({ spot, markers }) {
  const map = useMap()
  useEffect(() => {
    if (!spot) return
    map.setView([spot.latitude, spot.longitude], 16, { animate: false })
    markers.current[spot.id]?.openPopup()
  }, [spot?.id])
  return null
}

export default function Map({ spots, picked, onPick }) {
  const { t } = useLanguage()
  const [params] = useSearchParams()
  const markers = useRef({})
  const selected = spots.find(s => s.id === Number(params.get('spot')))

  return (
    <MapContainer center={[44.0, 17.8]} zoom={8} className="h-[600px] w-full">
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
      {spots.map(s => (
        <CircleMarker key={s.id} center={[s.latitude, s.longitude]} radius={10}
          bubblingMouseEvents={false} ref={m => { markers.current[s.id] = m }}>
          <Popup>
            <strong>{s.title}</strong>
            {s.image_url && <img src={s.image_url} alt={s.title} width="200" />}
            <Link to={`/gallery?art=${s.id}`}>{t.showMore} →</Link>
          </Popup>
        </CircleMarker>
      ))}
      <Focus spot={selected} markers={markers} />
      <ClickHandler onPick={onPick} />
      {picked && <CircleMarker center={picked} radius={10} pathOptions={{ color: 'deeppink' }} />}
    </MapContainer>
  )
}