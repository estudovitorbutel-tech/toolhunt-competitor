import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { Search, Filter, SlidersHorizontal, ArrowRight, ChevronLeft } from 'lucide-react'
import ToolCard from '../components/ToolCard'

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const [tools, setTools] = useState([])
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [query, setQuery] = useState(searchParams.get('q') || '')

  useEffect(() => {
    setCategories([])
    axios.get('/api/categories').then(res => setCategories(res.data))
  }, [])

  useEffect(() => {
    let timer
    const fetchTools = async () => {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        if (query) params.set('search', query)
        if (selectedCategory) params.set('category', selectedCategory)
        const res = await axios.get(`/api/tools?${params.toString()}&limit=50`)
        setTools(res.data)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    if (query || selectedCategory) {
      timer = setTimeout(fetchTools, 300)
    } else {
      setTools([])
    }
    return () => clearTimeout(timer)
  }, [query, selectedCategory])

  const handleSearch = () => {
    const params = new URLSearchParams(searchParams)
    if (query) params.set('q', query)
    else params.delete('q')
    setSearchParams(params)
    navigate(`/busca?${params.toString()}`)
  }

  return (
    <div className="space-y-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
            <ChevronLeft className="w-4 h-4" /> Voltar
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            {query ? `Resultados para \"${query}\"` : 'Explorar ferramentas'}
          </h1>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Buscar ferramentas, categorias ou funcionalidades..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
            >
              <ArrowRight className="w-4 h-4 inline mr-2" /> Buscar
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => { setSelectedCategory(''); const p = new URLSearchParams(searchParams); p.delete('category'); setSearchParams(p); navigate(`/busca?${p.toString()}`) }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedCategory ? '' : 'bg-blue-100 text-blue-700'}`}
            >
              Todas
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.slug)
                  const p = new URLSearchParams(searchParams)
                  p.set('category', cat.slug)
                  setSearchParams(p)
                  navigate(`/busca?${p.toString()}`)
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedCategory === cat.slug ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-gray-900">
            {tools.length} ferramenta{tools.length !== 1 ? 's' : ''} encontrada{tools.length !== 1 ? 's' : ''}
          </h2>
          <span className="text-sm text-gray-500">{loading ? 'Carregando...' : ''}</span>
        </div>

        {loading && (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
          </div>
        )}

        {!loading && tools.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma ferramenta encontrada</h3>
            <p className="text-sm">Tente ajustar seus termos de busca ou filtros.</p>
          </div>
        )}

        {!loading && tools.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}