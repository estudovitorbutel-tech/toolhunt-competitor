import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { Code, Layout, Layers, Terminal, Bot, FileCode, ArrowRight } from 'lucide-react'

const CATEGORY_ICONS = {
  codificacao: Code,
  editor: Layout,
  fullstack: Layers,
  terminal: Terminal,
  agente: Bot,
  frontend: FileCode,
}

const CATEGORY_DESCRIPTIONS = {
  codificacao: 'Ferramentas para escrever, revisar e otimizar código com IA.',
  editor: 'IDEs e editores de código com inteligência artificial integrada.',
  fullstack: 'Plataformas para criar aplicações completas do front-end ao back-end.',
  terminal: 'Terminais modernos com recursos de IA para produtividade.',
  agente: 'Engenheiros de software autônomos que planejam e executam tarefas complexas.',
  frontend: 'Ferramentas para criar interfaces de usuário e componentes React.',
}

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/categories').then(res => {
      setCategories(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4" />
        <p className="text-gray-600">Carregando categorias...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Categorias de Ferramentas</h1>
        <p className="text-gray-600 max-w-2xl">
          Explore ferramentas de desenvolvedor IA organizadas por categoria. Encontre a solução certa para cada etapa do seu fluxo de trabalho.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(cat => {
          const Icon = CATEGORY_ICONS[cat.slug] || FileCode
          return (
            <Link
              key={cat.id}
              to={`/categoria/${cat.slug}`}
              className="group block p-8 rounded-2xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{cat.name}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{CATEGORY_DESCRIPTIONS[cat.slug] || cat.description}</p>
              <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
                <span>Ver ferramentas</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}