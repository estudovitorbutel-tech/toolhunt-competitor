import express from 'express'
import { v4 as uuidv4 } from 'uuid'
import Database from 'better-sqlite3'
import path from 'path'

const router = express.Router()
const db = new Database(path.join(process.cwd(), 'database.sqlite'))

router.post('/', (req, res) => {
  const { tool_id, user_name, user_email, rating, title, content, pros, cons } = req.body
  const id = uuidv4()
  try {
    db.prepare(`INSERT INTO reviews (id, tool_id, user_name, user_email, rating, title, content, pros, cons)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
      id, tool_id, user_name, user_email, rating, title, content, pros, cons
    )
    const avg = db.prepare('SELECT AVG(rating) as avg, COUNT(*) as cnt FROM reviews WHERE tool_id = ?').get(tool_id)
    db.prepare('UPDATE tools SET rating = ?, review_count = ? WHERE id = ?').run(avg.avg, avg.cnt, tool_id)
    res.status(201).json({ id, ...req.body })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

router.get('/:toolId', (req, res) => {
  const reviews = db.prepare('SELECT * FROM reviews WHERE tool_id = ? ORDER BY created_at DESC').all(req.params.toolId)
  res.json(reviews)
})

export default router