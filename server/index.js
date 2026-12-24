import express from 'express'
import cors from 'cors'
import pg from 'pg'

const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

await db.query('SELECT 1')
console.log('Connected to PostgreSQL')

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001')
})