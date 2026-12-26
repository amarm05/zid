import { Link } from 'react-router-dom'
import { useLanguage } from './language.jsx'

export default function Home() {
  const { t } = useLanguage()
  const button = 'px-8 py-5 font-spray text-3xl text-black transition hover:scale-110'

  return (
    <div className="px-6 py-10 text-center">
      <img src="/logo.png" alt="Zid" className="mx-auto w-full max-w-2xl" />

      <p className="mx-auto mt-6 max-w-3xl font-spray text-3xl drop-shadow-[0_3px_4px_black]">
        {t.tagline}
      </p>

      <Link to="/spots" className="@container relative mx-auto mt-10 block max-w-4xl transition hover:scale-105">
        <img src="/mapBackground.png" alt="" className="w-full" />
        <span className="absolute inset-0 flex items-center justify-center font-spray text-[7cqw] text-zinc-950">
          {t.explore} →
        </span>
      </Link>

      <div className="mt-10 flex flex-wrap justify-center gap-6">
        <Link to="/walls" className={`${button} rotate-2 bg-pink-500`}>{t.walls}</Link>
        <Link to="/events" className={`${button} -rotate-1 bg-yellow-400`}>{t.events}</Link>
      </div>
    </div>
  )
}