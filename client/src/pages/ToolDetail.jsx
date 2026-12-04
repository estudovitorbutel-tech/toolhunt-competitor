import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { ArrowRight, ExternalLink, Star, ChevronLeft, Plus, Code, MessageSquare } from 'lucide-react'
import { toast } from 'react-hot-toast'
import PricingTier from '../components/PricingTier'
import FeatureBadge from '../components/FeatureBadge'

export default function ToolDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [tool, setTool] = useState(null)
  const [loading, setLoading] = useState(true)
  const [review, setReview] = useState({ user_name: '', rating: 5, title: '', content: '', pros: '', cons: '' })
  const [submitting, setSubmitting] = useState(false)
  const [userRating, setUserRating] = useState(5)
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    const fetchTool = async () => {
      try {
        const res = await axios.get(`/api/tools/${slug}`)
        setTool(res.data)
        setReviews(res.data.reviews || [])
      } catch (e) {
        toast.error('Erro ao carregar ferramenta')
        navigate('/')
      } finally {
        setLoading(false)
      }
    }
    fetchTool()
  }, [slug, navigate])

  const handleRating = (val) => {
    setUserRating(val)
    setReview({ ...review, rating: val })
  }

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await axios.post('/api/reviews', { tool_id: tool.id, ...review, rating: userRating })
      toast.success('Avaliação enviada com sucesso!')
      setReview({ user_name: '', rating: 5, title: '', content: '', pros: '', cons: '' })
      setUserRating(5)
      const res = await axios.get(`/api/tools/${slug}`)
      setTool(res.data)
      setReviews(res.data.reviews || [])
    } catch (e) {
      toast.error('Erro ao enviar avaliação')
    } finally {
      setSubmitting(false)
    }
  }

  const handleClick = async () => {
    try {
      await axios.post('/api/clicks', { tool_id: tool.id })
      window.open(tool.affiliate_url || tool.website_url, '_blank')
    } catch (e) {
      window.open(tool.website_url, '_blank')
    }
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4" />
      <p className="text-gray-600">Carregando detalhes...</p>
    </div>
  )

  if (!tool) return <div className="text-center py-20">Ferramenta não encontrada</div>

  const tiers = tool.pricing_tiers || []

  return (
    <div className="space-y-8">
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
            <div className="flex-shrink-0">
              <img
                src={tool.logo_url || 'https://api.dicebear.com/7px/avataaars/svg?seed=tool'}
                alt={tool.name}
                className="w-24 h-24 rounded-2xl shadow-lg bg-white object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${tool.free_tier ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>
                  {tool.free_tier ? 'Plano Grátis' : 'Pago'}
                </span>
                {tool.is_sponsored && (
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">Patrocinado</span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{tool.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg font-bold text-gray-800">{tool.rating?.toFixed(1) || '0.0'}</span>
                  <span className="text-sm text-gray-500 ml-1">({tool.review_count || 0} avaliações)</span>
                </div>
                <a href={tool.website_url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline font-medium flex items-center gap-1">
                  Site oficial <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <p className="text-gray-600 text-lg mb-6">{tool.short_description || tool.description}</p>
              <div className="flex gap-3">
                <a
                  href={tool.affiliate_url || tool.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClick}
                  className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2"
                >
                  Acessar ferramenta <ArrowRight className="w-5 h-5" />
                </a>
                <Link to="/" className="px-6 py-4 border border-gray-200 rounded-xl font-bold text-lg text-gray-700 hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                  <ChevronLeft className="w-5 h-5" /> Voltar
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Sobre a {tool.name}</h2>
            <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed">
              {tool.description.split('\n\n').map((para, i) => (
                <p key={i} className="mb-4">{para}</p>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4 text-blue-600" /> Recursos e Funcionalidades
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[1,2,3,4,5,6,7,8].map((i) => (
                  <FeatureBadge key={i} feature={`Recurso ${i+1}`} available={i < 4} />
                ))}
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Code className="w-4 h-4 text-blue-600" /> Casos de Uso
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">Desenvolvimento full-stack assistido por IA</li>
                <li className="flex items-center gap-2">Geração de código a partir de linguagem natural</li>
                <li className="flex items-center gap-2">Depuração e correção de erros automática</li>
                <li className="flex items-center gap-2">Integração com terminal e deploy</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {tiers.length > 0 && (
        <section className="bg-white border-t border-gray-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Planos e Preços</h2>
              <p className="text-gray-600">Escolha o plano que melhor se adapta às suas necessidades</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {tiers.map((tier, i) => (
                <PricingTier key={tier.id} tier={tier} isPopular={tier.is_popular === 1} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Avaliações</h2>
            <p className="text-gray-600">{reviews.length} avaliação{reviews.length !== 1 ? 's' : ''} de usuários reais</p>
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition-colors"
          >
            <MessageSquare className="w-4 h-4" /> Escrever avaliação
          </button>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.length > 0 ? (
            reviews.map(r => (
              <div key={r.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-semibold">
                    {r.user_name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-bold text-gray-900">{r.user_name}</span>
                      <div className="flex gap-0.5">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < r.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{r.title}</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{r.content}</p>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-12 text-gray-500">
              Nenhuma avaliação ainda. Seja o primeiro!
            </div>
          )}
        </div>
        <div id="review-form" className="mt-12 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Sua avaliação</h2>
          <form onSubmit={handleSubmitReview} className="space-y-6 max-w-2xl">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Seu nome</label>
                <input
                  type="text"
                  required
                  value={review.user_name}
                  onChange={(e) => setReview({ ...review, user_name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="João Silva"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Nota</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleRating(star)}
                      className={`w-8 h-8 rounded flex items-center justify-center transition-colors ${star <= userRating ? 'fill-yellow-400 text-yellow-400 bg-yellow-50' : 'text-gray-300 hover:text-yellow-400'}`}
                    >
                      <Star className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Título</label>
              <input
                type="text"
                value={review.title}
                onChange={(e) => setReview({ ...review, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ótima ferramenta para..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Comentário</label>
              <textarea
                rows={4}
                value={review.content}
                onChange={(e) => setReview({ ...review, content: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Conte sua experiência..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 disabled:opacity-60 transition-all shadow-lg shadow-blue-500/20"
            >
              {submitting ? 'Enviando...' : 'Enviar Avaliação'}
            </button>
          </form>
        </div>
      </section>

      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-8 text-center">Melhores alternativas à {tool.name}</h2>
          <div className="overflow-x-auto pb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-4 text-left font-bold text-gray-900">Recurso</th>
                  <th className="pb-4 text-left font-bold text-gray-900 w-1/3">{tool.name}</th>
                  <th className="pb-4 text-left font-bold text-gray-900 w-1/3">Cursor</th>
                  <th className="pb-4 text-left font-bold text-gray-900 w-1/3">Vercel v0</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-white transition-colors">
                  <td className="py-4 font-medium text-gray-900">Plano gratuito</td>
                  <td className="py-4"><FeatureBadge feature="Sim" available={true} /></td>
                  <td className="py-4"><FeatureBadge feature="Sim" available={true} /></td>
                  <td className="py-4"><FeatureBadge feature="Sim" available={true} /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-white transition-colors">
                  <td className="py-4 font-medium text-gray-900">IA nativa</td>
                  <td className="py-4"><FeatureBadge feature="Sim" available={true} /></td>
                  <td className="py-4"><FeatureBadge feature="Sim" available={true} /></td>
                  <td className="py-4"><FeatureBadge feature="Sim" available={true} /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-white transition-colors">
                  <td className="py-4 font-medium text-gray-900">Deploy na nuvem</td>
                  <td className="py-4"><FeatureBadge feature="Sim" available={true} /></td>
                  <td className="py-4"><FeatureBadge feature="Não" available={false} /></td>
                  <td className="py-4"><FeatureBadge feature="Sim" available={true} /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-white transition-colors">
                  <td className="py-4 font-medium text-gray-900">Preço inicial</td>
                  <td className="py-4 font-mono text-sm">Grátis</td>
                  <td className="py-4 font-mono text-sm">$20/mês</td>
                  <td className="py-4 font-mono text-sm">Grátis</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}