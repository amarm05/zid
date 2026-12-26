import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './auth.jsx'
import { useLanguage } from './language.jsx'

export default function AuthPage({ mode }) {
  const { enter } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    const { username, password } = e.target
    const status = await enter(mode, username.value, password.value)
    if (status === 409) return setError(t.errorTaken)
    if (status === 401) return setError(t.errorWrong)
    if (status) return setError(t.errorInvalid)
    navigate(mode === 'register' ? '/tag' : '/')
  }

  return (
    <div className="relative mx-auto mt-10 max-w-sm bg-stone-100 p-6 text-zinc-900 shadow-2xl">
      <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-yellow-200/80" />
      <h1 className="font-spray text-4xl">{t[mode]}</h1>
      <form onSubmit={submit} className="mt-5 flex flex-col gap-4">
        <label className="font-bold">
          {t.username}
          <input name="username" required maxLength={20} className="mt-1 w-full border-2 border-zinc-900 bg-white p-2 font-normal" />
        </label>
        <label className="font-bold">
          {t.password}
          <input name="password" type="password" required minLength={6} className="mt-1 w-full border-2 border-zinc-900 bg-white p-2 font-normal" />
        </label>
        {error && <p className="font-bold text-red-700">{error}</p>}
        <button className="cursor-pointer bg-pink-500 px-4 py-3 font-spray text-2xl">{t[mode]}</button>
      </form>
    </div>
  )
}