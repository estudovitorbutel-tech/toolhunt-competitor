import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { ArrowRight, Star, Zap, Layers, Bot, Code, Terminal, Layout } from 'lucide-react'
import ToolCard from '../components/ToolCard'
import SearchBar from '../components/SearchBar'

const CATEGORIES = [
  { slug: 'codificacao', name: 'Codificação', icon: Code },
  { slug: 'editor', name: 'Editores de Código', icon: Layout },
  { slug: 'fullstack', name: 'Full-Stack', icon: Layers },
  { slug: 'terminal', name: 'Terminal', icon: Terminal },
  { slug: 'frontend', name: 'Frontend', icon: Layout },
  { slug: 'agente', name: 'Agentes IA', icon: Bot },
]

export default function Home() {
  const [tools, setTools] = useState([])
  const [loading, setLoading] = useState(true)
  const [sponsored, setSponsored] = useState([])
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [toolsRes, sponsoredRes] = await Promise.all([
          axios.get('/api/tools?limit=12&sort=rating&order=desc'),
          axios.get('/api/tools/sponsored/list')
        ])
        setTools(toolsRes.data)
        setSponsored(sponsoredRes.data)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleSearch = (q) => {
    navigate(`/busca?q=${encodeURIComponent(q)}`)
  }

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-gray-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-6 uppercase tracking-wider">
            <Zap className="w-3 h-3" /> Nova alternativa ao Tool Quest Store
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Descubra as melhores<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600"> ferramentas de desenvolvedor IA</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Compare preços, recursos, avaliações e alternativas. A plataforma mais moderna e rápida para encontrar a ferramenta certa para o seu projeto.
          </p>
          <SearchBar
            query={initialQuery}
            onSearch={handleSearch}
            onClear={() => navigate('/')}
            onFilter={() => navigate('/categorias')}
          />
        </div>
      </section>

      <section className="border-y border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Ferramentas indexadas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">12+</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Categorias</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">Grátis</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Busca e comparação</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">0% spam</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Avaliações reais</div>
            </div>
          </div>
        </div>
      </section>

      {sponsored.length > 0 && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-gray-900">Destaques Patrocinados</h2>
              <Link to="/busca" className="text-sm text-blue-600 font-medium hover:underline">Ver todos →</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sponsored.map(tool => (
                <ToolCard key={tool.id} tool={tool} isSponsored />
              ))}
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-900">Em alta nesta semana</h2>
            <Link to="/busca" className="text-sm text-blue-600 font-medium hover:underline">Ver todos →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-8 text-center">Explore por categoria</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map(cat => {
              const Icon = cat.icon
              return (
                <Link
                  key={cat.slug}
                  to={`/categoria/${cat.slug}`}
                  className="group flex flex-col items-center justify-center gap-2 p-6 rounded-xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{cat.name}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 opacity-20">
              <Star className="w-24 h-24 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Quer listar sua ferramenta?</h2>
            <p className="text-blue-100 mb-8 max-w-lg mx-auto text-sm">
              Alcance milhares de desenvolvedores com uma listagem patrocinada ou submeta sua ferramenta gratuitamente.
            </p>
            <Link to="/busca" className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-lg">
              Submeter ferramenta <ArrowRight className="w-4 h-4 inline ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}