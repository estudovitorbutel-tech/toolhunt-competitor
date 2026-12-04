import { Search, Filter, X } from 'lucide-react'
import { useState } from 'react'

export default function SearchBar({ query, onSearch, onClear, onFilter }) {
  const [localQuery, setLocalQuery] = useState(query || '')

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar ferramentas, categorias ou funcionalidades..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && onSearch(localQuery)}
            className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
          />
        </div>
        <button
          onClick={() => onSearch(localQuery)}
          className="px-6 py-3.5 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 transform hover:-translate-y-0.5"
        >
          Buscar
        </button>
        <button
          onClick={onFilter}
          className="hidden md:flex items-center gap-2 px-5 py-3.5 border border-gray-200 rounded-xl bg-white text-gray-700 font-medium hover:bg-gray-50 transition-all"
        >
          <Filter className="w-4 h-4" /> Filtros
        </button>
        {localQuery && (
          <button
            onClick={onClear}
            className="hidden md:flex items-center gap-2 px-5 py-3.5 border border-gray-200 rounded-xl bg-white text-gray-700 font-medium hover:bg-gray-50 transition-all"
          >
            <X className="w-4 h-4" /> Limpar
          </button>
        )}
      </div>
    </div>
  )
}