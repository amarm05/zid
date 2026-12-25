import { Link } from 'react-router-dom'
import { useLanguage } from './language.jsx'

export default function Home() {
    const { t } = useLanguage()
    return (
    <div className="rounded-lg bg-zinc-900 px-6 py-16 text-center text-white">
      <h1 className="-rotate-3 text-8xl font-black text-pink-500 drop-shadow-[5px_5px_0_#facc15]">ZID</h1>
      <p className="mx-auto mt-6 max-w-md text-xl">{t.tagline}</p>
      <Link to="/spots" className="mt-8 inline-block rotate-2 bg-lime-300 px-6 py-3 font-bold text-black">
        {t.explore}
      </Link>
    </div>
  )
}