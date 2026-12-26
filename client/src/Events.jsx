import { useEffect, useState } from 'react'
import { useLanguage } from './language.jsx'

export default function Events() {
    const { t } = useLanguage() 
        const [events, setEvents] = useState([])

        function load() {
            fetch ('/api/events').then(r => r.json()).then(setEvents)
        }

        useEffect(load, [])

        return (
            <div className = "mx-auto max-w-4xl">
                <h1 className = "mb-8 text-center font-spray text-5xl text-lime-300">{t.events}</h1>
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
    