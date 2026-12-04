import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import Database from 'better-sqlite3'
import path from 'path'

const app = express()
const PORT = process.env.PORT || 3001

const db = new Database(path.join(process.cwd(), 'database.sqlite'))

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }))

db.exec(`
  CREATE TABLE IF NOT EXISTS tools (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    short_description TEXT,
    category TEXT,
    tags TEXT,
    website_url TEXT,
    affiliate_url TEXT,
    logo_url TEXT,
    rating REAL DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    pricing_model TEXT,
    free_tier INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_featured INTEGER DEFAULT 0,
    is_sponsored INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS pricing_tiers (
    id TEXT PRIMARY KEY,
    tool_id TEXT NOT NULL,
    name TEXT NOT NULL,
    price_monthly REAL,
    price_yearly REAL,
    features TEXT,
    is_popular INTEGER DEFAULT 0,
    FOREIGN KEY (tool_id) REFERENCES tools(id)
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    tool_id TEXT NOT NULL,
    user_name TEXT NOT NULL,
    user_email TEXT,
    rating INTEGER NOT NULL,
    title TEXT,
    content TEXT,
    pros TEXT,
    cons TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tool_id) REFERENCES tools(id)
  );

  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    icon TEXT
  );

  CREATE TABLE IF NOT EXISTS clicks (
    id TEXT PRIMARY KEY,
    tool_id TEXT NOT NULL,
    clicked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tool_id) REFERENCES tools(id)
  );
`)

import toolsRouter from './routes/tools.js'
import categoriesRouter from './routes/categories.js'
import reviewsRouter from './routes/reviews.js'
import clicksRouter from './routes/clicks.js'

app.use('/api/tools', toolsRouter)
app.use('/api/categories', categoriesRouter)
app.use('/api/reviews', reviewsRouter)
app.use('/api/clicks', clicksRouter)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`)
})