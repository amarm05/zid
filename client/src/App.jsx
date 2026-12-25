import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Map from './Map.jsx'
import Home from './Home.jsx'

async function shrink(file) {
  const img = await createImageBitmap(file)
  const scale = Math.min(1, 800 / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = img.width * scale
  canvas.height = img.height * scale
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.7)
}

function Spots() {
  const [spots, setSpots] = useState([])
  const [picked, setPicked] = useState(null)

  useEffect(() => {
    fetch('/api/spots').then(r => r.json()).then(setSpots)
  }, [])

  async function addSpot(e) {
    e.preventDefault()
    const form = e.target
    const file = form.photo.files[0]
    const image_url = file ? await shrink(file) : null
    const res = await fetch('/api/spots', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: form.title.value, latitude: picked.lat, longitude: picked.lng, image_url })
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
      <form onSubmit={addSpot} className="my-4 flex flex-wrap gap-2">
        <input name="title" required placeholder="Spot name" className="border p-2" />
        <input name="photo" type="file" accept="image/*" />
        <button disabled={!picked} className="bg-pink-500 px-4 py-2 text-white disabled:opacity-40">Add spot</button>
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
          <Route path="/" element={<Home />} />
          <Route path="/spots" element={<Spots />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}