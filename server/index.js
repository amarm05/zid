import express from 'express'
import cors from 'cors'
import { db } from './db.js'
import spots from './routes/spots.js'
import events from './routes/events.js'


const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))
app.use('/api/spots', spots)
app.use('/api/events', events)

app.get('/api/health', (req, res) => res.json({ ok: true }))

await db.query('SELECT 1')
console.log('Connected to PostgreSQL')
app.listen(3001, () => console.log('Server running on http://localhost:3001'))