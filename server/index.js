import express from 'express'
import cors from 'cors'
import { db } from './db.js'
import spots from './routes/spots.js'
import auth from './routes/auth.js'

const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))
app.use('/api/spots', spots)
app.use('/api/auth', auth)

app.get('/api/health', (req, res) => res.json({ ok: true }))

await db.query('SELECT 1')
console.log('Connected to PostgreSQL')
app.listen(3001, () => console.log('Server running on http://localhost:3001'))