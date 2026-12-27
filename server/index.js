import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import { db } from './db.js'
import spots from './routes/spots.js'
import events from './routes/events.js'
import auth from './routes/auth.js'
import walls from './routes/walls.js'

const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))
app.use('/api/spots', spots)
app.use('/api/events', events)
app.use('/api/auth', auth)
app.use('/api/walls', walls)

app.get('/api/health', (req, res) => res.json({ ok: true }))

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../client/dist')
app.use(express.static(dist))
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api')) return next()
  res.sendFile(path.join(dist, 'index.html'))
})

await db.query('SELECT 1')
console.log('Connected to PostgreSQL')
const port = process.env.PORT || 3001
app.listen(port, () => console.log(`Server running on port ${port}`))