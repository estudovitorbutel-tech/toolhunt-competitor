import { Link, useLocation } from 'react-router-dom'
import { Search, Menu, X, Star, Plus, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [query, setQuery] = useState('')
  const location = useLocation()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      window.location.href = `/busca?q=${encodeURIComponent(query.trim())}`
    }
  }

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link
              to="/"
              className="flex items-center gap-2"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">
                <Star className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600">ToolHunt</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsOpen(false)}>
                Início
              </Link>
              <Link to="/categorias" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsOpen(false)}>
                Categorias
              </Link>
              <Link to="/anuncie" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsOpen(false)}>
                Anuncie
              </Link>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar ferramentas..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={handleSearch}
                  className="pl-10 pr-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64 transition-all"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
              <Link
                to="/ferramenta/groq-build"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25 transform hover:scale-[1.02]"
              >
                <ArrowRight className="w-4 h-4 inline mr-1" /> Acessar Groq Build
              </Link>
            </div>

            <button
              className="md:hidden text-gray-600"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white border-b border-gray-100">
            <div className="px-4 py-4 space-y-4">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Buscar ferramentas..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </form>
              <Link to="/" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-lg">Início</Link>
              <Link to="/categorias" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-lg">Categorias</Link>
              <Link to="/submit" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-lg">Submeter ferramenta</Link>
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700">
                <ArrowRight className="w-4 h-4 inline mr-1" /> Acessar Groq Build
              </button>
            </div>
          </div>
        )}
      </nav>

      <div className="h-20" />
    </>
  )
}