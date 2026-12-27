import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, CircleMarker, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useLanguage } from './language.jsx'
import { useAuth, authHeader } from './auth.jsx'
import { shrink } from './shrink.js'

function Picker({ onPick }) {
  useMapEvents({ click: e => onPick(e.latlng) })
  return null
}

export default function Walls() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const [walls, setWalls] = useState([])
  const [picked, setPicked] = useState(null)

  function load() {
    fetch('/api/walls').then(r => r.json()).then(setWalls)
  }

  useEffect(load, [])

  async function addWall(e) {
    e.preventDefault()
    const form = e.target
    const file = form.photo.files[0]
    const res = await fetch('/api/walls', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeader() },
      body: JSON.stringify({
        title: form.title.value,
        contact: form.contact.value,
        latitude: picked.lat,
        longitude: picked.lng,
        image_url: file ? await shrink(file) : null
      })
    })
    if (!res.ok) return alert(t.errorInvalid)
    form.reset()
    setPicked(null)
    load()
  }

  async function remove(id) {
    await fetch(`/api/walls/${id}`, { method: 'DELETE', headers: authHeader() })
    load()
  }

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="mb-8 text-center font-spray text-5xl text-lime-300">{t.walls}</h1>

      {user ? (
        <form onSubmit={addWall} className="mx-auto mb-10 flex max-w-2xl flex-col gap-3 bg-stone-100 p-5 text-zinc-900 shadow-2xl">
          <h2 className="font-spray text-3xl">{t.offerWall}</h2>
          <input name="title" required placeholder={t.wallName} className="border-2 border-zinc-900 bg-white p-2" />
          <input name="contact" required placeholder={t.contact} className="border-2 border-zinc-900 bg-white p-2" />
          <p className="text-sm">{t.contactWarning}</p>
          <input name="photo" type="file" accept="image/*" />
          <p className="font-bold">{picked ? `✓ ${t.chosen}` : t.addHint}</p>
          <div className="isolate">
            <MapContainer center={[44.0, 17.8]} zoom={7} className="h-72 w-full">
              <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
              <Picker onPick={setPicked} />
              {picked && <CircleMarker center={picked} radius={10} />}
            </MapContainer>
          </div>
          <button disabled={!picked} className="cursor-pointer bg-pink-500 p-3 font-spray text-2xl disabled:opacity-40">{t.offerWall}</button>
        </form>
      ) : (
        <Link to="/login" className="mx-auto mb-10 block max-w-sm bg-pink-500 p-3 text-center font-bold text-black">{t.loginToOffer}</Link>
      )}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {walls.map(w => (
          <li key={w.id} className="bg-stone-100 p-3 text-zinc-900 shadow-2xl odd:rotate-1 even:-rotate-1">
            {w.image_url && <img src={w.image_url} alt={w.title} className="aspect-[4/3] w-full object-cover" />}
            <h2 className="mt-2 font-spray text-2xl">{w.title}</h2>
            <p className="break-words">{w.contact}</p>
            <Link to={`/spots?wall=${w.id}`} className="mt-2 block font-bold underline">{t.viewLocation} →</Link>
            {user?.id === w.user_id && (
              <button type="button" onClick={() => remove(w.id)} className="mt-2 cursor-pointer text-red-700 underline">{t.remove}</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}