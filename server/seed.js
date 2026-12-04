import Database from 'better-sqlite3'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

const db = new Database(path.join(process.cwd(), 'database.sqlite'))

const categories = [
  { id: uuidv4(), name: 'Codificação', slug: 'codificacao', description: 'Ferramentas para escrever e revisar código', icon: 'code' },
  { id: uuidv4(), name: 'Editores de Código', slug: 'editor', description: 'IDEs e editores com IA integrada', icon: 'edit' },
  { id: uuidv4(), name: 'Full-Stack', slug: 'fullstack', description: 'Crie aplicações completas do front ao back', icon: 'layers' },
  { id: uuidv4(), name: 'Terminal', slug: 'terminal', description: 'Terminais modernos com recursos de IA', icon: 'terminal' },
  { id: uuidv4(), name: 'Frontend', slug: 'frontend', description: 'Ferramentas para interface do usuário', icon: 'layout' },
  { id: uuidv4(), name: 'Agentes IA', slug: 'agente', description: 'Engenheiros de software autônomos', icon: 'robot' }
]

try {
  db.exec('BEGIN TRANSACTION')
  const insertCat = db.prepare(`INSERT OR REPLACE INTO categories (id, name, slug, description, icon) VALUES (?, ?, ?, ?, ?)`)
  categories.forEach(c => insertCat.run(c.id, c.name, c.slug, c.description, c.icon))
  db.exec('COMMIT')
  console.log('✅ Categorias populadas!')
} catch (e) {
  db.exec('ROLLBACK')
  console.error('❌ Erro:', e.message)
} finally {
  db.close()
}

const tools = [
  {
    id: uuidv4(), name: 'Groq Build', slug: 'groq-build',
    description: 'Agente de codificação baseado em terminal que constrói aplicações full-stack usando modelos Groq extremamente rápidos.',
    short_description: 'Agente de codificação IA baseado em terminal com velocidade Groq.',
    category: 'codificacao', tags: 'terminal,agente,full-stack,groq,codificacao,automacao',
    website_url: 'https://groq.com/build', affiliate_url: 'https://groq.com/build?ref=toolhunt',
    logo_url: 'https://api.dicebear.com/7px/avataaars/svg?seed=Groq',
    pricing_model: 'freemium', free_tier: 1, rating: 4.2, review_count: 128,
    is_featured: 1, is_sponsored: 0
  },
  {
    id: uuidv4(), name: 'Cursor', slug: 'cursor',
    description: 'Editor de código baseado em VS Code com IA integrada.',
    short_description: 'Editor de código com IA nativa baseado em VS Code.',
    category: 'editor', tags: 'editor,vscode,ia,codificacao,refatoracao',
    website_url: 'https://cursor.sh', affiliate_url: 'https://cursor.sh?ref=toolhunt',
    logo_url: 'https://api.dicebear.com/7px/avataaars/svg?seed=Cursor',
    pricing_model: 'freemium', free_tier: 1, rating: 4.8, review_count: 456,
    is_featured: 1, is_sponsored: 0
  },
  {
    id: uuidv4(), name: 'GitHub Copilot', slug: 'github-copilot',
    description: 'Parceiro de programação IA da GitHub que sugere código em tempo real.',
    short_description: 'Parceiro de programação IA da GitHub.',
    category: 'editor', tags: 'copilot,github,vscode,ia,sugestoes',
    website_url: 'https://github.com/features/copilot', affiliate_url: 'https://github.com/features/copilot?ref=toolhunt',
    logo_url: 'https://api.dicebear.com/7px/avataaars/svg?seed=Copilot',
    pricing_model: 'assinatura', free_tier: 0, rating: 4.5, review_count: 892,
    is_featured: 1, is_sponsored: 0
  },
  {
    id: uuidv4(), name: 'Bolt.new', slug: 'bolt-new',
    description: 'Desenvolva, execute e implante aplicações full-stack diretamente no navegador.',
    short_description: 'Full-stack no navegador com deploy instantâneo.',
    category: 'fullstack', tags: 'bolt,navegador,fullstack,deploy,sem-configuracao',
    website_url: 'https://bolt.new', affiliate_url: 'https://bolt.new?ref=toolhunt',
    logo_url: 'https://api.dicebear.com/7px/avataaars/svg?seed=Bolt',
    pricing_model: 'freemium', free_tier: 1, rating: 4.3, review_count: 187,
    is_featured: 1, is_sponsored: 0
  },
  {
    id: uuidv4(), name: 'Vercel v0', slug: 'vercel-v0',
    description: 'Gere interfaces de usuário React com Tailwind CSS usando prompts de texto.',
    short_description: 'Gere UI React com Tailwind via texto.',
    category: 'frontend', tags: 'react,tailwind,ui,geracao,v0,vercel',
    website_url: 'https://v0.dev', affiliate_url: 'https://v0.dev?ref=toolhunt',
    logo_url: 'https://api.dicebear.com/7px/avataaars/svg?seed=V0',
    pricing_model: 'freemium', free_tier: 1, rating: 4.6, review_count: 298,
    is_featured: 1, is_sponsored: 0
  },
  {
    id: uuidv4(), name: 'Warp', slug: 'warp',
    description: 'Terminal moderno para desenvolvedores com IA integrada.',
    short_description: 'Terminal moderno com IA para desenvolvedores.',
    category: 'terminal', tags: 'terminal,ia,produtividade,macos,linux',
    website_url: 'https://warp.dev', affiliate_url: 'https://warp.dev?ref=toolhunt',
    logo_url: 'https://api.dicebear.com/7px/avataaars/svg?seed=Warp',
    pricing_model: 'freemium', free_tier: 1, rating: 4.4, review_count: 312,
    is_featured: 0, is_sponsored: 0
  },
  {
    id: uuidv4(), name: 'Replit Agent', slug: 'replit-agent',
    description: 'Crie aplicações do zero usando linguagem natural.',
    short_description: 'Crie apps do zero com linguagem natural na nuvem.',
    category: 'fullstack', tags: 'replit,nuvem,fullstack,agente,deploy',
    website_url: 'https://replit.com', affiliate_url: 'https://replit.com?ref=toolhunt',
    logo_url: 'https://api.dicebear.com/7px/avataaars/svg?seed=Replit',
    pricing_model: 'freemium', free_tier: 1, rating: 4.1, review_count: 203,
    is_featured: 0, is_sponsored: 1
  },
  {
    id: uuidv4(), name: 'Devin', slug: 'devin',
    description: 'Engenheiro de software IA autônomo.',
    short_description: 'Engenheiro de software IA autônomo.',
    category: 'agente', tags: 'devin,agente,autonomo,engenharia,software',
    website_url: 'https://devin.ai', affiliate_url: 'https://devin.ai?ref=toolhunt',
    logo_url: 'https://api.dicebear.com/7px/avataaars/svg?seed=Devin',
    pricing_model: 'assinatura', free_tier: 0, rating: 4.0, review_count: 67,
    is_featured: 0, is_sponsored: 0
  }
]

const tiers = [
  { id: uuidv4(), tool_id: tools[0].id, name: 'Free', price_monthly: 0, price_yearly: 0, features: JSON.stringify(['5 projetos por mês','Acesso a modelos básicos','Suporte comunitário']), is_popular: 0 },
  { id: uuidv4(), tool_id: tools[0].id, name: 'Pro', price_monthly: 30, price_yearly: 300, features: JSON.stringify(['Projetos ilimitados','Modelos Groq rápidos','Suporte prioritário','Colaboração em equipe']), is_popular: 1 },
  { id: uuidv4(), tool_id: tools[1].id, name: 'Hobby', price_monthly: 0, price_yearly: 0, features: JSON.stringify(['200 completions por mês','Chat básico','Extensões limitadas']), is_popular: 0 },
  { id: uuidv4(), tool_id: tools[1].id, name: 'Pro', price_monthly: 20, price_yearly: 200, features: JSON.stringify(['Completions ilimitadas','Chat avançado','Todos os modelos','Indexação de código']), is_popular: 1 },
  { id: uuidv4(), tool_id: tools[2].id, name: 'Individual', price_monthly: 10, price_yearly: 100, features: JSON.stringify(['Completions ilimitadas','Chat com código','Suporte a todas as linguagens']), is_popular: 1 },
  { id: uuidv4(), tool_id: tools[2].id, name: 'Business', price_monthly: 19, price_yearly: 190, features: JSON.stringify(['Tudo do Individual','Gerenciamento de equipe','Políticas de privacidade','Suporte prioritário']), is_popular: 0 },
  { id: uuidv4(), tool_id: tools[3].id, name: 'Free', price_monthly: 0, price_yearly: 0, features: JSON.stringify(['3 projetos públicos','Deploy na nuvem Replit','Comunidade']), is_popular: 0 },
  { id: uuidv4(), tool_id: tools[3].id, name: 'Pro', price_monthly: 20, price_yearly: 200, features: JSON.stringify(['Projetos ilimitados','Replit Agent','Domínios personalizados','Suporte prioritário']), is_popular: 1 },
  { id: uuidv4(), tool_id: tools[4].id, name: 'Free', price_monthly: 0, price_yearly: 0, features: JSON.stringify(['Gerações ilimitadas','Tailwind CSS','Export de código']), is_popular: 1 },
]

try {
  db.exec('BEGIN TRANSACTION')
  const insertCat = db.prepare(`INSERT OR REPLACE INTO categories (id, name, slug, description, icon) VALUES (?, ?, ?, ?, ?)`)
  const insertTool = db.prepare(`INSERT OR REPLACE INTO tools (id, name, slug, description, short_description, category, tags, website_url, affiliate_url, logo_url, pricing_model, free_tier, rating, review_count, is_featured, is_sponsored) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
  const insertTier = db.prepare(`INSERT OR REPLACE INTO pricing_tiers (id, tool_id, name, price_monthly, price_yearly, features, is_popular) VALUES (?, ?, ?, ?, ?, ?, ?)`)

  categories.forEach(c => insertCat.run(c.id, c.name, c.slug, c.description, c.icon))
  tools.forEach(t => insertTool.run(t.id, t.name, t.slug, t.description, t.short_description, t.category, t.tags, t.website_url, t.affiliate_url, t.logo_url, t.pricing_model, t.free_tier, t.rating, t.review_count, t.is_featured, t.is_sponsored))
  tiers.forEach(t => insertTier.run(t.id, t.tool_id, t.name, t.price_monthly, t.price_yearly, t.features, t.is_popular))
  db.exec('COMMIT')
  console.log('✅ Banco de dados populado com sucesso!')
  console.log(`📊 ${categories.length} categorias, ${tools.length} ferramentas, ${tiers.length} planos de preço`)
} catch (e) {
  db.exec('ROLLBACK')
  console.error('❌ Erro ao popular banco:', e.message)
} finally {
  db.close()
}