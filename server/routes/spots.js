import { requireAuth } from '../requireAuth.js'
import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM spots ORDER BY id DESC')
  res.json(rows)
})

router.post('/', requireAuth, async (req, res) => {
  const { title, latitude, longitude, image_url } = req.body
  if (!title?.trim() || !Number.isFinite(latitude) || !Number.isFinite(longitude))
    return res.status(400).json({ error: 'Invalid input' })
  if (image_url && !String(image_url).startsWith('data:image/jpeg;base64,'))
    return res.status(400).json({ error: 'Invalid image' })
  const { rows } = await db.query(
    'INSERT INTO spots (title, latitude, longitude, image_url) VALUES ($1, $2, $3, $4) RETURNING *',
    [title.trim(), latitude, longitude, image_url])
  res.status(201).json(rows[0])
})

export default router