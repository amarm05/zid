import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from './language.jsx'

const scatter = [
  '-rotate-6 sm:translate-y-4',
  'rotate-3 sm:-translate-y-3',
  '-rotate-2 sm:translate-y-8',
]

function Card({ to, image, label, color = 'text-zinc-950' }) {
  return (
    <Link to={to} className="@container relative block transition hover:scale-105">
      <img src={image} alt="" className="w-full" />
      <span className={`absolute inset-0 flex items-center justify-center px-4 font-spray text-[8cqw] ${color}`}>
        {label} →
      </span>
    </Link>
  )
}

export default function Home() {
  const { t } = useLanguage()
  const [latest, setLatest] = useState([])

  useEffect(() => {
    fetch('/api/spots')
      .then(r => r.json())
      .then(spots => setLatest(spots.filter(s => s.image_url).slice(0, 3)))
  }, [])

  return (
    <div className="px-6 py-10 text-center">
      <img src="/logo.png" alt="Zid" className="mx-auto w-full max-w-2xl" />

      <p className="mx-auto mt-6 max-w-3xl font-spray text-3xl drop-shadow-[0_3px_4px_black]">
        {t.tagline}
      </p>

      {latest.length > 0 && (
        <section className="mt-12">
          <h2 className="font-spray text-4xl text-lime-300 drop-shadow-[0_3px_4px_black]">{t.latest}</h2>
          <div className="mt-8 flex flex-wrap items-start justify-center gap-8 pb-8">
            {latest.map((s, i) => (
              <Link key={s.id} to={`/gallery?art=${s.id}`}
                className={`relative w-64 bg-stone-100 p-3 pb-4 text-zinc-900 shadow-2xl transition hover:z-10 hover:rotate-0 hover:scale-110 ${scatter[i]}`}>
                <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-yellow-200/70" />
                <img src={s.image_url} alt={s.title} className="aspect-square w-full object-cover" />
                <p className="mt-3 truncate font-spray text-xl">{s.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mx-auto mt-10 grid max-w-9xl items-center gap-8 md:grid-cols-2">
        <Card to="/spots" image="/mapBackground.png" label={t.explore} />
        <Card to="/gallery" image="/galleryBackground.png" label={t.gallery} />
        <Card to="/walls" image="/wallsBackground.png" label={t.walls} />
        <Card to="/events" image="/eventsBackground.png" label={t.events} />
      </div>
    </div>
  )
}