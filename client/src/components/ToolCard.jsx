import { Link } from 'react-router-dom'
import { Star, ExternalLink, Plus } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ToolCard({ tool, isSponsored = false }) {
  const stars = Math.round(tool.rating || 0)
  const starArray = Array(5).fill(0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group ${isSponsored ? 'border-blue-100 bg-blue-50' : ''}`}
    >
      {isSponsored && (
        <div className="absolute top-2 right-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
          Patrocinado
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <img
              src={tool.logo_url || 'https://api.dicebear.com/7px/avataaars/svg?seed=tool'}
              alt={tool.name}
              className="w-10 h-10 rounded-lg bg-gray-100 object-cover"
            />
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">{tool.category}</span>
          </div>
          {isSponsored && (
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-semibold">
              Patrocinado
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
          <Link to={`/ferramenta/${tool.slug}`} className="hover:underline">
            {tool.name}
          </Link>
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{tool.short_description || tool.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-800">
              {tool.rating?.toFixed(1) || '0.0'}
            </span>
            <span className="text-xs text-gray-500 ml-1">({tool.review_count || 0})</span>
          </div>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {tool.free_tier ? 'Grátis' : 'Pago'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/ferramenta/${tool.slug}`}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 transform hover:-translate-y-0.5 group-hover:scale-[1.02]"
          >
            Ver detalhes <ArrowRight className="w-4 h-4 inline ml-1" />
          </Link>
          <a
            href={tool.affiliate_url || tool.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 border border-gray-200 bg-white text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-all group-hover:border-blue-300 group-hover:text-blue-600"
          >
            Acessar <ExternalLink className="w-4 h-4 inline ml-1" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}