import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useLanguage } from './language.jsx'

export default function Gallery() {
  const { t } = useLanguage()
  const [spots, setSpots] = useState([])
  const [params] = useSearchParams()
  const selected = Number(params.get('art'))

  useEffect(() => {
    fetch('/api/spots').then(r => r.json()).then(setSpots)
  }, [])

  useEffect(() => {
    document.getElementById(`art-${selected}`)?.scrollIntoView({ block: 'center' })
  }, [spots, selected])

  return (
    <>
      <h1 className="mb-6 font-spray text-5xl text-lime-300">{t.gallery}</h1>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {spots.map(s => (
          <li key={s.id} id={`art-${s.id}`}
            className={`bg-zinc-900 p-3 shadow-lg ${s.id === selected ? 'ring-4 ring-lime-300' : ''}`}>
            {s.image_url
              ? <img src={s.image_url} alt={s.title} className="aspect-[4/5] w-full bg-black object-contain" />
              : <div className="flex aspect-[4/5] items-center justify-center bg-zinc-800 text-zinc-400">{t.noPhoto}</div>}
            <h2 className="mt-2 text-lg font-bold">{s.title}</h2>
            {s.username && (
              <p className="mt-1 flex items-center gap-2 text-sm">
                {s.avatar && <img src={s.avatar} alt="" className="h-8 w-8 rounded-full" />}
                {s.username}
              </p>
            )}
            <Link to={`/spots?spot=${s.id}`} className="mt-2 inline-block text-lime-300 underline">
              {t.viewLocation} →
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}