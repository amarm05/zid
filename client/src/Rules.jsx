import { useLanguage } from './language.jsx'

const scatter = [
  '-rotate-6 sm:translate-y-4',
  'rotate-3 sm:-translate-y-3',
  '-rotate-2 sm:translate-y-8',
  'rotate-6 sm:-translate-y-1',
  '-rotate-3 sm:translate-y-5',
]

export default function Rules() {
  const { t } = useLanguage()

  return (
    <footer className="mt-16 px-6 py-10 text-center">
      <h2 className="font-spray text-4xl text-lime-300 drop-shadow-[0_3px_4px_black]">{t.rulesTitle}</h2>
      <ol className="mt-10 flex flex-wrap items-start justify-center gap-8 pb-8">
        {t.rules.map((rule, i) => (
          <li key={i}
            className={`relative w-56 bg-stone-100 p-3 pb-5 text-zinc-900 shadow-2xl transition hover:z-10 hover:rotate-0 hover:scale-110 ${scatter[i]}`}>
            <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-yellow-200/70" />
            <span className="flex h-24 items-center justify-center bg-zinc-900 font-spray text-6xl text-lime-300">{i + 1}</span>
            <p className="mt-3 font-bold">{rule}</p>
          </li>
        ))}
      </ol>
    </footer>
  )
}