import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../requireAuth.js'

const router = Router()

router.get('/', async (req, res) => {
  const { rows } = await db.query(
    `SELECT spots.*, users.username, users.avatar
     FROM spots LEFT JOIN users ON users.id = spots.user_id
     ORDER BY spots.id DESC`)
  res.json(rows)
})

router.post('/', requireAuth, async (req, res) => {
  const { title, latitude, longitude, image_url } = req.body
  if (!title?.trim() || !Number.isFinite(latitude) || !Number.isFinite(longitude))
    return res.status(400).json({ error: 'Invalid input' })
  if (image_url && !String(image_url).startsWith('data:image/jpeg;base64,'))
    return res.status(400).json({ error: 'Invalid image' })
  const { rows } = await db.query(
    'INSERT INTO spots (title, latitude, longitude, image_url, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [title.trim(), latitude, longitude, image_url, req.userId])
  res.status(201).json(rows[0])
})

export default router