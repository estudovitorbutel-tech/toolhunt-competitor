import express from 'express'
import { v4 as uuidv4 } from 'uuid'
import Database from 'better-sqlite3'
import path from 'path'

const router = express.Router()
const db = new Database(path.join(process.cwd(), 'database.sqlite'))

router.post('/', (req, res) => {
  const { tool_id } = req.body
  const id = uuidv4()
  try {
    db.prepare('INSERT INTO clicks (id, tool_id) VALUES (?, ?)').run(id, tool_id)
    res.status(201).json({ success: true })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

export default router