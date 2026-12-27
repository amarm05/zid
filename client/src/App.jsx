import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Map from './Map.jsx'
import Home from './Home.jsx'
import { LanguageProvider, useLanguage } from './language.jsx'
import ComingSoon from './ComingSoon.jsx'
import Gallery from './Gallery.jsx'
import Rules from './Rules.jsx'
import Events from './Events.jsx'
import { AuthProvider, useAuth, authHeader } from './auth.jsx'
import AuthPage from './AuthPage.jsx'
import TagPage from './TagPage.jsx'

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
  const { user } = useAuth()
  const [spots, setSpots] = useState([])
  const [picked, setPicked] = useState(null)
  const [fileName, setFileName] = useState('')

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
      headers: { 'Content-Type': 'application/json', ...authHeader() },
      body: JSON.stringify({ title: form.title.value, latitude: picked.lat, longitude: picked.lng, image_url })
    })
    if (!res.ok) return alert(t.addError)
    const spot = await res.json()
    setSpots([spot, ...spots])
    setPicked(null)
    setFileName('')
    form.reset()
  }

  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="mb-6 font-spray text-5xl text-lime-300">{t.spots}</h1>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="isolate min-w-0 flex-1 border-8 border-stone-100 shadow-2xl">
          <Map spots={spots} picked={picked} onPick={setPicked} />
        </div>

        <aside className="relative w-full bg-stone-100 p-6 text-zinc-900 shadow-2xl lg:w-80">
          <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-yellow-200/80" />
          <h2 className="font-spray text-3xl">{t.addTitle}</h2>
          <p className={`mt-3 border-2 border-dashed p-3 font-bold ${picked ? 'border-green-600 text-green-700' : 'border-zinc-400 text-zinc-600'}`}>
            {picked ? `✓ ${t.chosen}` : t.addHint}
          </p>
          {user ? (
            <form onSubmit={addSpot} className="mt-5 flex flex-col gap-4">
              <label className="font-bold">
                {t.spotName}
                <input name="title" required className="mt-1 w-full border-2 border-zinc-900 bg-white p-2 font-normal" />
              </label>

              <div>
                <p className="font-bold">{t.spotImage}</p>
                <label className="mt-1 inline-block cursor-pointer bg-zinc-900 px-4 py-2 font-bold text-white hover:bg-zinc-700 focus-within:ring-4 focus-within:ring-lime-400">
                  {t.chooseFile}
                  <input name="photo" type="file" accept="image/*" className="sr-only"
                    onChange={e => setFileName(e.target.files[0]?.name || '')} />
                </label>
                <p className="mt-2 text-sm break-all">{fileName || t.noFile}</p>
              </div>

              <button disabled={!picked} className="cursor-pointer bg-pink-500 px-4 py-3 font-spray text-2xl text-black hover:bg-pink-400 disabled:cursor-not-allowed disabled:opacity-40">
                {t.addSpot}
              </button>
            </form>
          ) : (
            <Link to="/login" className="mt-5 block bg-pink-500 p-3 text-center font-bold">{t.loginToAdd}</Link>
          )}
        </aside>
      </div>
    </div>
  )
}

function Nav() {
  const { t, lang, toggle } = useLanguage()
  const { user, logout } = useAuth()
  const link = 'font-spray text-2xl text-white hover:text-lime-300'
  const flag = 'cursor-pointer transition hover:scale-110'

  return (
    <nav className="flex flex-wrap items-center gap-6 bg-black/60 px-6 py-3">
      <Link to="/"><img src="/logo.png" alt="Zid" className="h-20 w-auto" /></Link>
      <Link to="/spots" className={link}>{t.spots}</Link>
      <Link to="/gallery" className={link}>{t.gallery}</Link>
      <Link to="/walls" className={link}>{t.walls}</Link>
      <Link to="/events" className={link}>{t.events}</Link>

      <div className="ml-auto flex items-center gap-4 text-lg text-white">
        {user ? (
          <>
            <Link to="/tag" className="flex items-center gap-2 hover:text-lime-300">
              {user.avatar && <img src={user.avatar} alt="" className="h-10 w-10 rounded-full" />}
              {user.username}
            </Link>
            <button type="button" onClick={logout} className="cursor-pointer hover:text-lime-300">{t.logout}</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-lime-300">{t.login}</Link>
            <span className="text-white/50">|</span>
            <Link to="/register" className="hover:text-lime-300">{t.register}</Link>
          </>
        )}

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
      <AuthProvider>
        <BrowserRouter>
          <Nav />
          <main className="p-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/spots" element={<Spots />} />
              <Route path="/walls" element={<ComingSoon page="walls" />} />
              <Route path="/events" element={<Events />} />
              <Route path="/login" element={<AuthPage key="login" mode="login" />} />
              <Route path="/register" element={<AuthPage key="register" mode="register" />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/tag" element={<TagPage />} />
            </Routes>
          </main>
          <Rules />
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  )
}