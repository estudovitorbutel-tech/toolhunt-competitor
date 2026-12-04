import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Mail, CheckCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

export default function SubmitTool() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [step, setStep] = useState(1)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      toast.success('Ferramenta submetida com sucesso! Estamos revisando.')
      setStep(2)
    } catch (err) {
      toast.error('Erro ao submeter ferramenta. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  if (step === 2) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
            <CheckCircle className="w-8 h-8" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Obrigado!</h1>
        <p className="text-gray-600 mb-8">
          Sua ferramenta foi submetida e está em análise. Entraremos em contato em breve.
        </p>
        <Link
          to="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
        >
          Voltar para o início <ArrowRight className="w-4 h-4 inline ml-2" />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Submeter sua Ferramenta</h1>
        <p className="text-gray-600">
          Ajude desenvolvedores a descobrir sua ferramenta de IA. A submissão é gratuita e será revisada pela nossa equipe.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Nome da ferramenta *</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Groq Build"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Categoria *</label>
              <select
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione uma categoria</option>
                <option value="codificacao">Codificação</option>
                <option value="editor">Editores de Código</option>
                <option value="fullstack">Full-Stack</option>
                <option value="terminal">Terminal</option>
                <option value="frontend">Frontend</option>
                <option value="agente">Agentes IA</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Descrição curta *</label>
            <textarea
              rows={3}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Descreva em uma frase o que a ferramenta faz..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Descrição detalhada *</label>
            <textarea
              rows={6}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Conte mais sobre os recursos, casos de uso e diferenciais..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">URL do site *</label>
              <input
                type="url"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://exemplo.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">URL do logo</label>
              <input
                type="url"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://exemplo.com/logo.png"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Tags (separadas por vírgula)</label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="ia, codificacao, terminal, produtividade"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Modelo de preços *</label>
            <select
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="freemium">Freemium (Grátis + Pago)</option>
              <option value="assinatura">Apenas Assinatura</option>
              <option value="pago_unico">Pagamento Único</option>
              <option value="gratuito">Totalmente Grátis</option>
            </select>
          </div>

          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
            />
            <label className="text-sm text-gray-600 leading-none mt-0.5">
              Possui plano gratuito?
            </label>
          </div>

          <div className="pt-6 border-t border-gray-100">
            <button
              type="submit"
              disabled={submitting}
              className="w-full px-6 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 disabled:opacity-60 transition-all shadow-lg shadow-blue-500/20"
            >
              {submitting ? 'Enviando...' : 'Submeter Ferramenta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}