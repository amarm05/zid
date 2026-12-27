import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../requireAuth.js'

const router = Router()

router.get('/', async (req, res) => {
  const { rows } = await db.query(
    `SELECT id, title, city, to_char(event_date, 'YYYY-MM-DD') AS event_date, user_id
     FROM events WHERE events.event_date >= CURRENT_DATE
     ORDER BY events.event_date`
  )
  res.json(rows)
})

router.post('/', requireAuth, async (req, res) => {
  const { title, city, event_date } = req.body
  if (!title?.trim() || !city?.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(event_date))
    return res.status(400).json({ error: 'Invalid input' })
  await db.query(
    'INSERT INTO events (title, city, event_date, user_id) VALUES ($1, $2, $3, $4)',
    [title.trim(), city.trim(), event_date, req.userId]
  )
  res.status(201).json({ ok: true })
})

router.delete('/:id', requireAuth, async (req, res) => {
  const { rowCount } = await db.query(
    'DELETE FROM events WHERE id = $1 AND user_id = $2',
    [Number(req.params.id) || 0, req.userId]
  )
  if (rowCount === 0) return res.status(404).json({ error: 'Not found or not allowed' })
  res.json({ ok: true })
})

export default router