import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth, authHeader } from './auth.jsx'
import { useLanguage } from './language.jsx'

const colors = ['#ec4899', '#bef264', '#facc15', '#22d3ee', '#ffffff']

export default function TagPage() {
  const { user, reload } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const canvas = useRef(null)
  const [color, setColor] = useState(colors[0])

  function clear() {
    const ctx = canvas.current.getContext('2d')
    ctx.fillStyle = '#18181b'
    ctx.fillRect(0, 0, 300, 300)
  }

  useEffect(() => { if (canvas.current) clear() }, [user?.id])

  function spray(e) {
    const box = canvas.current.getBoundingClientRect()
    const x = (e.clientX - box.left) * (300 / box.width)
    const y = (e.clientY - box.top) * (300 / box.height)
    const ctx = canvas.current.getContext('2d')
    ctx.fillStyle = color
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = Math.random() * 12
      ctx.fillRect(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, 1.5, 1.5)
    }
  }

  async function save() {
    const res = await fetch('/api/auth/avatar', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...authHeader() },
      body: JSON.stringify({ avatar: canvas.current.toDataURL('image/png') })
    })
    if (!res.ok) return alert(t.errorInvalid)
    await reload()
    navigate('/')
  }

  if (!user) return <p className="text-center"><Link to="/login" className="underline">{t.login}</Link></p>

  return (
    <div className="mx-auto max-w-sm text-center">
      <h1 className="font-spray text-4xl text-lime-300">{t.tagTitle}</h1>
      <canvas ref={canvas} width="300" height="300"
        className="mt-5 w-full touch-none cursor-crosshair border-8 border-stone-100"
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); spray(e) }}
        onPointerMove={e => e.buttons === 1 && spray(e)} />
      <div className="mt-4 flex justify-center gap-3">
        {colors.map(c => (
          <button key={c} type="button" onClick={() => setColor(c)} aria-label={c}
            className={`h-10 w-10 cursor-pointer rounded-full ${c === color ? 'scale-125' : 'opacity-60'}`}
            style={{ backgroundColor: c }} />
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-4">
        <button type="button" onClick={clear} className="cursor-pointer bg-zinc-800 px-5 py-3 font-bold">{t.clear}</button>
        <button type="button" onClick={save} className="cursor-pointer bg-pink-500 px-5 py-3 font-spray text-2xl text-black">{t.saveTag}</button>
      </div>
    </div>
  )
}