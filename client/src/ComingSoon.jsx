import { useLanguage } from './language.jsx'

export default function ComingSoon({ page }) {
  const { t } = useLanguage()
  return (
    <div className="rounded-lg bg-black/50 px-6 py-24 text-center">
      <h1 className="font-spray text-6xl text-lime-300">{t[page]}</h1>
      <p className="mt-6 text-2xl">{t.soon}</p>
    </div>
  )
}