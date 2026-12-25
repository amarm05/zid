import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export default function Map({ spots }) {
  return (
    <MapContainer center={[44.0, 17.8]} zoom={8} className="h-[500px] w-full">
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {spots.map(s => (
        <CircleMarker key={s.id} center={[s.latitude, s.longitude]} radius={10}>
          <Popup>{s.title}</Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}