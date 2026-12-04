import { Link } from 'react-router-dom'
import { Github, Twitter, Mail, Star, ArrowRight } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded flex items-center justify-center text-white">
                <Star className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white">ToolHunt</span>
            </div>
            <p className="text-sm text-gray-400 max-w-xs">
              A alternativa moderna para descobrir, comparar e avaliar ferramentas de desenvolvedor IA.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Ferramentas</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Todas as ferramentas</Link></li>
              <li><Link to="/categorias" className="hover:text-blue-400 transition-colors">Categorias</Link></li>
              <li><Link to="/busca" className="hover:text-blue-400 transition-colors">Busca avançada</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Em alta</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Sobre nós</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Para Desenvolvedores</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Submeter ferramenta</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">API pública</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Documentação</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Programa de afiliados</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-400">
            © {currentYear} ToolHunt. Todos os direitos reservados.
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}