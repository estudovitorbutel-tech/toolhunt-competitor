# ToolHunt - Concorrente ao Tool Quest Store

Plataforma moderna para descobrir, comparar e avaliar ferramentas de desenvolvedor IA. Alternativa superior ao Tool Quest Store com foco em experiência do usuário, avaliações reais e monetização transparente.

## 🚀 Funcionalidades

- **Catálogo de ferramentas**: Páginas detalhadas com preços, recursos, casos de uso e FAQ
- **Sistema de avaliações**: Usuários podem deixar notas e comentários verificados com prós/contras
- **Comparativo de alternativas**: Tabela lado-a-lado com recursos de cada ferramenta
- **Busca e filtros**: Busca instantânea por nome, categoria e funcionalidades
- **Listagens patrocinadas**: Espaço para ferramentas em destaque (monetização)
- **Modo responsivo**: Mobile-first com Tailwind CSS
- **API REST**: Backend em Node.js/Express com SQLite
- **Submissão de ferramentas**: Página para desenvolvedores submeterem suas ferramentas
- **Página de anúncios**: Pacotes de publicidade para empresas

## 📁 Estrutura do Projeto

```
tool-competitor/
├── client/                 # Frontend React + Vite + Tailwind
│   ├── src/
│   │   ├── components/    # Navbar, Footer, ToolCard, PricingTier, FeatureBadge, SearchBar
│   │   ├── pages/         # Home, ToolDetail, Search, Categories, SubmitTool, Advertise
│   │   ├── hooks/         # useApi (hooks personalizados)
│   │   ├── utils/         # formatters (utilitários de formatação)
│   │   ├── App.jsx        # Roteamento
│   │   └── main.jsx       # Ponto de entrada
│   ├── public/            # Arquivos estáticos
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/                # Backend Node.js + Express + SQLite
│   ├── index.js           # Servidor e inicialização do banco
│   ├── routes/            # tools, categories, reviews, clicks
│   └── seed.js            # Dados iniciais
├── Dockerfile             # Containerização
├── docker-compose.yml     # Orquestração
├── .env.example           # Variáveis de ambiente
├── .gitignore
├── robots.txt             # SEO
├── sitemap.xml            # SEO
├── .github/workflows/ci.yml  # CI/CD
└── package.json           # Workspaces (concurrently)
```

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Docker (opcional)

### Passos

```bash
# 1. Navegar para o projeto
cd tool-competitor

# 2. Instalar dependências
npm install

# 3. Popular o banco de dados
cd server && node seed.js && cd ..

# 4. Executar em desenvolvimento
npm run dev
```

### URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- Health check: http://localhost:3001/api/health

## 💰 Monetização

- Links de Afiliado: R$ 50-500 por conversão
- Listagem Básica: R$ 299/mês
- Listagem Profissional: R$ 799/mês
- Enterprise: R$ 1.999/mês

## 🎯 Diferenciais

1. Design moderno com animações suaves
2. Avaliações reais com prós/contras
3. Busca instantânea com debounce
4. Comparativo visual lado-a-lado
5. Mobile-first
6. API aberta
7. Transparência de conteúdo patrocinado