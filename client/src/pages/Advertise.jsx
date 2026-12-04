import { Link } from 'react-router-dom'
import { Target, TrendingUp, Users } from 'lucide-react'

export default function Advertise() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Anuncie no ToolHunt</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Alcance desenvolvedores que estão ativamente procurando ferramentas de IA para seus projetos.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Por que anunciar?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm text-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Público Alvo</h3>
            <p className="text-gray-600 text-sm">
              Desenvolvedores, engenheiros de software e CTOs procurando ferramentas de IA.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm text-center">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Tráfego Qualificado</h3>
            <p className="text-gray-600 text-sm">
              Visitantes com alto intenção de conversão e adoção de novas ferramentas.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm text-center">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Comunidade Engajada</h3>
            <p className="text-gray-600 text-sm">
              Usuários que deixam avaliações, comparam ferramentas e tomam decisões de compra.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Planos de Publicidade</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-8 rounded-2xl border border-gray-200 bg-white text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Básico</h3>
            <div className="text-3xl font-bold text-gray-900 mb-4">R$ 299<span className="text-sm text-gray-500 font-normal">/mês</span></div>
            <ul className="space-y-3 text-left text-sm text-gray-600 mb-6">
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Listagem em categoria</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Destaque em busca</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 5.000 impressões</li>
              <li className="flex items-center gap-2"><span className="text-red-500">✗</span> Posicionamento premium</li>
              <li className="flex items-center gap-2"><span className="text-red-500">✗</span> Relatório mensal</li>
            </ul>
            <button className="w-full py-3 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              Começar
            </button>
          </div>
          <div className="p-8 rounded-2xl border border-blue-500 bg-blue-50 text-center relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Mais Popular
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Profissional</h3>
            <div className="text-3xl font-bold text-gray-900 mb-4">R$ 799<span className="text-sm text-gray-500 font-normal">/mês</span></div>
            <ul className="space-y-3 text-left text-sm text-gray-600 mb-6">
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Listagem patrocinada na home</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Destaque em busca</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 20.000 impressões</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Posicionamento premium</li>
              <li className="flex items-center gap-2"><span className="text-red-500">✗</span> Relatório mensal detalhado</li>
            </ul>
            <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25">
              Começar
            </button>
          </div>
          <div className="p-8 rounded-2xl border border-gray-200 bg-white text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Enterprise</h3>
            <div className="text-3xl font-bold text-gray-900 mb-4">R$ 1.999<span className="text-sm text-gray-500 font-normal">/mês</span></div>
            <ul className="space-y-3 text-left text-sm text-gray-600 mb-6">
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Home page takeover</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 100.000 impressões</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Posicionamento premium</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Relatório mensal detalhado</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Gerente de conta dedicado</li>
            </ul>
            <button className="w-full py-3 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              Falar com vendas
            </button>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Formatos de Anúncio</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mx-auto mb-4 text-gray-500">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Links de Afiliado</h3>
            <p className="text-gray-600 text-sm mb-4">
              Ganhe comissão quando usuários se cadastrarem através do seu link de afiliado.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>• Comissão por conversão</li>
              <li>• Rastreamento em tempo real</li>
              <li>• Pagamento mensal</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mx-auto mb-4 text-gray-500">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Listagem Patrocinada</h3>
            <p className="text-gray-600 text-sm mb-4">
              Sua ferramenta aparece com destaque em resultados de busca e categorias.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>• Badge "Patrocinado"</li>
              <li>• Posicionamento prioritário</li>
              <li>• Métricas de cliques</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mx-auto mb-4 text-gray-500">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Banner Display</h3>
            <p className="text-gray-600 text-sm mb-4">
              Banners estáticos ou animados em posições estratégicas do site.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>• Home page</li>
              <li>• Páginas de categoria</li>
              <li>• Detalhes da ferramenta</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-blue-600 rounded-2xl p-8 text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Pronto para anunciar?</h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto text-sm">
            Entre em contato com nossa equipe comercial e comece a alcançar desenvolvedores hoje mesmo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:vendas@toolhunt.com" className="px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all">
              vendas@toolhunt.com
            </a>
            <Link to="/submit" className="px-6 py-3 border border-white text-white rounded-xl font-bold hover:bg-white/10 transition-all">
              Submeter ferramenta grátis
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}