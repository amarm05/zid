import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Map from './Map.jsx'

function Spots() {
  const [spots, setSpots] = useState([])
  useEffect(() => {
    fetch('/api/spots').then(r => r.json()).then(setSpots)
  }, [])
  const [picked, setPicked] = useState(null)

  async function addSpot(e) {
    e.preventDefault()
    const form = e.target
    const res = await fetch('/api/spots', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: form.title.value, latitude: picked.lat, longitude: picked.lng })
    })
    if (!res.ok) return alert('Could not add the spot')
    const spot = await res.json()
    setSpots([spot, ...spots])
    setPicked(null)
    form.reset()
  }
  return (
  <>
    <Map spots={spots} picked={picked} onPick={setPicked} />
    <form onSubmit={addSpot} className="my-4 flex gap-2">
      <input name="title" required placeholder="Spot name" className="border p-2" />
      <button disabled={!picked} className="bg-pink-500 px-4 text-white disabled:opacity-40">Add spot</button>
    </form>
    <ul>{spots.map(s => <li key={s.id}>{s.title}</li>)}</ul>
  </>
)
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="flex gap-4 p-4 text-pink-500 font-bold">
        <Link to="/">Zid</Link><Link to="/spots">Spots</Link>
      </nav>
      <main className="p-4">
        <Routes>
          <Route path="/" element={<h1 className="text-6xl">Zid</h1>} />
          <Route path="/spots" element={<Spots />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}