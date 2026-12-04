import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ToolDetail from './pages/ToolDetail'
import Search from './pages/Search'
import Categories from './pages/Categories'
import SubmitTool from './pages/SubmitTool'
import Advertise from './pages/Advertise'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ferramenta/:slug" element={<ToolDetail />} />
            <Route path="/busca" element={<Search />} />
            <Route path="/categorias" element={<Categories />} />
            <Route path="/categoria/:slug" element={<Search />} />
            <Route path="/submit" element={<SubmitTool />} />
            <Route path="/anuncie" element={<Advertise />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App