import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM spots ORDER BY id DESC')
  res.json(rows)
})

router.post('/', async (req, res) => {
  const { title, latitude, longitude } = req.body
  if (!title?.trim() || !Number.isFinite(latitude) || !Number.isFinite(longitude))
    return res.status(400).json({ error: 'Invalid input' })
  const { rows } = await db.query(
    'INSERT INTO spots (title, latitude, longitude) VALUES ($1, $2, $3) RETURNING *',
    [title.trim(), latitude, longitude])
  res.status(201).json(rows[0])
})

export default router