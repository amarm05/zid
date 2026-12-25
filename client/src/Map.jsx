import { MapContainer, TileLayer, CircleMarker, Popup, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

function ClickHandler({ onPick }) {
  useMapEvents({ click: e => onPick(e.latlng) })
  return null
}

export default function Map({ spots, picked, onPick }) {
  return (
    <MapContainer center={[44.0, 17.8]} zoom={8} className="h-[500px] w-full">
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
      {spots.map(s => (
        <CircleMarker key={s.id} center={[s.latitude, s.longitude]} radius={10}>
          <Popup>{s.title}{s.image_url && <img src={s.image_url} alt={s.title} width="200" />}</Popup>
        </CircleMarker>
      ))}
      <ClickHandler onPick={onPick} />
      {picked && <CircleMarker center={picked} radius={10} pathOptions={{ color: 'deeppink' }} />}
    </MapContainer>
  )
}