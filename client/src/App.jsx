import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Map from './Map.jsx'

function Spots() {
  const [spots, setSpots] = useState([])
  useEffect(() => {
    fetch('/api/spots').then(r => r.json()).then(setSpots)
  }, [])
  return (
  <>
    <Map spots={spots} />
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