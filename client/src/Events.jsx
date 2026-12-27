import { useEffect, useState } from 'react'
import { useLanguage } from './language.jsx'
import { useAuth, authHeader } from './auth.jsx'

export default function Events() {
    const { t } = useLanguage() 
    const { user } = useAuth()
        const [events, setEvents] = useState([])

        function load() {
            fetch ('/api/events').then(r => r.json()).then(setEvents)
        }

        useEffect(load, [])

        async function addEvent(e) 
        {
        e.preventDefault()
         const form = e.target
        const res = await fetch('/api/events', {
        method: 'POST',
         headers: { 'Content-Type': 'application/json', ...authHeader() },
         body: JSON.stringify(Object.fromEntries(new FormData(form)))
         })
        if (!res.ok) return alert(t.errorInvalid)
        form.reset()
        load()
        }

        return (
            <div className = "mx-auto max-w-4xl">
                <h1 className = "mb-8 text-center font-spray text-5xl text-lime-300">{t.events}</h1>
                {user && (
                <form onSubmit={addEvent} className="mb-8 flex flex-wrap justify-center gap-3 bg-black/60 p-4">
                <input name="title" required placeholder={t.eventName} className="bg-white p-2 text-black" />
                <input name="city" required placeholder={t.city} className="bg-white p-2 text-black" />
                <input name="event_date" type="date" required className="bg-white p-2 text-black" />
                <button className="cursor-pointer bg-pink-500 px-4 font-bold text-black">{t.addEvent}</button>
                </form>
)}
                {events.length === 0 && <p className = "text-center">{t.noEvents}</p>}
                <ul className = "flex flex-col gap-6">
                    {events.map(e => (
                        <li key = {e.id} className = "flex bg-stone-100 text-zinc-900 shadow-2xl odd:rotate-1 even:-rotate-1">
                            <div className = "flex w-40 items-center justify-center border-r-4 border-dashed border-zinc-900 bg-yellow-400 p-3 font-spray text-xl">
                                {e.event_date.split('-').reverse().join('.')}
                            </div>
                            <div className = "p-4">
                                <h2 className = "font-spray text-2xl">{e.title}</h2>
                                <p className = "font-bold">{e.city}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }
    