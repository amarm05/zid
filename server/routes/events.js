import { Router } from 'express' 
import { db } from '../db.js'

const router = Router()

router.get('/', async (req, res) => {
    const {rows} = await db.query(
        `SELECT id, title, city, to_char(event_date, 'YYYY-MM-DD') AS event_date
        FROM events WHERE events.event_date >= CURRENT_DATE
        ORDER BY events.event_date`)    
    
    res.json(rows)
})

export default router