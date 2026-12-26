import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Map from './Map.jsx'
import Home from './Home.jsx'
import { LanguageProvider, useLanguage } from './language.jsx'
import ComingSoon from './ComingSoon.jsx'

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
  const { t } = useLanguage()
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
    if (!res.ok) return alert(t.addError)
    const spot = await res.json()
    setSpots([spot, ...spots])
    setPicked(null)
    form.reset()
  }

  return (
    <>
      <h1 className="mb-4 font-spray text-5xl text-lime-300">{t.spots}</h1>
      <Map spots={spots} picked={picked} onPick={setPicked} />
      <form onSubmit={addSpot} className="my-4 flex flex-wrap gap-2">
        <input name="title" required placeholder={t.spotName} className="border p-2" />
        <input name="photo" type="file" accept="image/*" />
        <button disabled={!picked} className="bg-pink-500 px-4 py-2 text-white disabled:opacity-40">{t.addSpot}</button>
      </form>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {spots.map(s => (
          <li key={s.id} className="bg-zinc-900 p-3 text-white shadow-lg odd:rotate-1 even:-rotate-1">
            {s.image_url
              ? <img src={s.image_url} alt={s.title} className="h-48 w-full object-cover" />
              : <div className="flex h-48 items-center justify-center bg-zinc-800 text-zinc-400">{t.noPhoto}</div>}
            <h2 className="mt-2 text-lg font-bold">{s.title}</h2>
          </li>
        ))}
      </ul>
    </>
  )
}

function Nav() {
  const { t, lang, toggle } = useLanguage()
  const link = 'font-spray text-2xl text-white hover:text-lime-300'
  const flag = 'cursor-pointer transition hover:scale-110'

  return (
    <nav className="flex flex-wrap items-center gap-6 bg-black/60 px-6 py-3">
      <Link to="/"><img src="/logo.png" alt="Zid" className="h-20 w-auto" /></Link>
      <Link to="/spots" className={link}>{t.spots}</Link>
      <Link to="/walls" className={link}>{t.walls}</Link>
      <Link to="/events" className={link}>{t.events}</Link>

      <div className="ml-auto flex items-center gap-4 text-lg text-white">
        <Link to="/login" className="hover:text-lime-300">{t.login}</Link>
        <span className="text-white/50">|</span>
        <Link to="/register" className="hover:text-lime-300">{t.register}</Link>

        <button type="button" onClick={() => lang !== 'bs' && toggle()} aria-label="Bosanski" aria-pressed={lang === 'bs'}
          className={`ml-4 ${flag} ${lang === 'bs' ? 'scale-110' : 'opacity-40'}`}>
          <img src="/BIHflag.png" alt="" className="h-10 w-auto" />
        </button>
        <button type="button" onClick={() => lang !== 'en' && toggle()} aria-label="English" aria-pressed={lang === 'en'}
          className={`${flag} ${lang === 'en' ? 'scale-110' : 'opacity-40'}`}>
          <img src="/UKflag.png" alt="" className="h-10 w-auto" />
        </button>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Nav />
        <main className="p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/spots" element={<Spots />} />
            <Route path="/walls" element={<ComingSoon page="walls" />} />
            <Route path="/events" element={<ComingSoon page="events" />} />
            <Route path="/login" element={<ComingSoon page="login" />} />
            <Route path="/register" element={<ComingSoon page="register" />} />
          </Routes>
        </main>
      </BrowserRouter>
    </LanguageProvider>
  )
}