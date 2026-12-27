import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../requireAuth.js'

const router = Router()

router.get('/', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM walls ORDER BY id DESC')
  res.json(rows)
})

router.post('/', requireAuth, async (req, res) => {
  const { title, contact, latitude, longitude, image_url } = req.body
  if (!title?.trim() || !contact?.trim() || !Number.isFinite(latitude) || !Number.isFinite(longitude))
    return res.status(400).json({ error: 'Invalid input' })
  if (image_url && !String(image_url).startsWith('data:image/jpeg;base64,'))
    return res.status(400).json({ error: 'Invalid image' })
  await db.query(
    'INSERT INTO walls (title, contact, latitude, longitude, image_url, user_id) VALUES ($1, $2, $3, $4, $5, $6)',
    [title.trim(), contact.trim(), latitude, longitude, image_url, req.userId])
  res.status(201).json({ ok: true })
})

router.delete('/:id', requireAuth, async (req, res) => {
  await db.query('DELETE FROM walls WHERE id = $1 AND user_id = $2', [Number(req.params.id) || 0, req.userId])
  res.json({ ok: true })
})

export default router