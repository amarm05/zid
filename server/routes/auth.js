import { requireAuth } from '../requireAuth.js'
import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { db } from '../db.js'

const router = Router()
const sign = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })

router.post('/register', async (req, res) => {
  const { username, password } = req.body
  if (typeof username !== 'string' || !username.trim() ||
      typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ error: 'Invalid input' })

  const hash = await bcrypt.hash(password, 10)
  const { rows } = await db.query(
    'INSERT INTO users (username, password_hash) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING id',
    [username.trim(), hash])
  if (!rows[0]) return res.status(409).json({ error: 'Username taken' })
  res.status(201).json({ token: sign(rows[0].id) })
})

router.post('/login', async (req, res) => {
  const { username, password } = req.body
  const { rows } = await db.query('SELECT * FROM users WHERE username = $1', [String(username).trim()])
  if (!rows[0] || !(await bcrypt.compare(String(password), rows[0].password_hash)))
    return res.status(401).json({ error: 'Wrong username or password' })
  res.json({ token: sign(rows[0].id) })
})

router.get('/me', requireAuth, async (req, res) => {
  const { rows } = await db.query('SELECT id, username, avatar FROM users WHERE id = $1', [req.userId])
  if (!rows[0]) return res.status(401).json({ error: 'User not found' })
  res.json(rows[0])
})

router.put('/avatar', requireAuth, async (req, res) => {
  const { avatar } = req.body
  if (typeof avatar !== 'string' || !avatar.startsWith('data:image/png;base64,') || avatar.length > 500000)
    return res.status(400).json({ error: 'Invalid image' })
  await db.query('UPDATE users SET avatar = $1 WHERE id = $2', [avatar, req.userId])
  res.json({ ok: true })
})

export default router