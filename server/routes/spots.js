import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM spots ORDER BY id DESC')
  res.json(rows)
})

export default router