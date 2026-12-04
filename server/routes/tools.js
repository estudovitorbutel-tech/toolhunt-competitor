import express from 'express'
import { v4 as uuidv4 } from 'uuid'
import Database from 'better-sqlite3'
import path from 'path'

const router = express.Router()
const db = new Database(path.join(process.cwd(), 'database.sqlite'))

router.get('/', (req, res) => {
  const { category, search, sort = 'rating', order = 'desc', limit = 50, offset = 0 } = req.query
  let query = 'SELECT * FROM tools WHERE 1=1'
  const params = []

  if (category) {
    query += ' AND category = ?'
    params.push(category)
  }
  if (search) {
    query += ' AND (name LIKE ? OR description LIKE ? OR tags LIKE ?)'
    params.push(`%${search}%`, `%${search}%`, `%${search}%`)
  }

  query += ` ORDER BY ${sort} ${order} LIMIT ? OFFSET ?`
  params.push(parseInt(limit), parseInt(offset))

  const tools = db.prepare(query).all(params)
  res.json(tools)
})

router.get('/:slug', (req, res) => {
  const tool = db.prepare('SELECT * FROM tools WHERE slug = ?').get(req.params.slug)
  if (!tool) return res.status(404).json({ error: 'Tool not found' })

  const tiers = db.prepare('SELECT * FROM pricing_tiers WHERE tool_id = ?').all(tool.id)
  const reviews = db.prepare('SELECT * FROM reviews WHERE tool_id = ? ORDER BY created_at DESC LIMIT 10').all(tool.id)

  res.json({ ...tool, pricing_tiers: tiers, reviews })
})

router.get('/featured/list', (req, res) => {
  const tools = db.prepare('SELECT * FROM tools WHERE is_featured = 1 ORDER BY rating DESC LIMIT 12').all()
  res.json(tools)
})

router.get('/sponsored/list', (req, res) => {
  const tools = db.prepare('SELECT * FROM tools WHERE is_sponsored = 1 ORDER BY rating DESC LIMIT 6').all()
  res.json(tools)
})

router.post('/', (req, res) => {
  const { name, slug, description, short_description, category, tags, website_url, affiliate_url, logo_url, pricing_model, free_tier, is_featured, is_sponsored } = req.body
  const id = uuidv4()
  try {
    db.prepare(`INSERT INTO tools (id, name, slug, description, short_description, category, tags, website_url, affiliate_url, logo_url, pricing_model, free_tier, is_featured, is_sponsored)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
      id, name, slug, description, short_description, category, tags, website_url, affiliate_url, logo_url, pricing_model, free_tier ? 1 : 0, is_featured ? 1 : 0, is_sponsored ? 1 : 0
    )
    res.status(201).json({ id, ...req.body })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

export default router