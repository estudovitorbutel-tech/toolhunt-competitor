import express from 'express'
import Database from 'better-sqlite3'
import path from 'path'

const router = express.Router()
const db = new Database(path.join(process.cwd(), 'database.sqlite'))

router.get('/', (req, res) => {
  const categories = db.prepare('SELECT * FROM categories ORDER BY name ASC').all()
  res.json(categories)
})

export default router