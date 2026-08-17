import Pokemons from './pages/Pokemons'
import Productos from './pages/Productos'
import Usuarios from './pages/Usuarios'
import { Routes, Route, Link } from 'react-router-dom'


function App() {

  return (
    <>
      <nav className="bg-slate-900 text-white shadow-md mx-auto flex items-center px-6 py-4 gap-8">
          <Link className="text-white hover:text-blue-400 transition-colors" to="/pokemon">Pokemon</Link>
          <Link className="text-white hover:text-blue-400 transition-colors" to="/productos">Productos</Link>
          <Link className="text-white hover:text-blue-400 transition-colors" to="/usuarios">Usuarios</Link>
      </nav>

      <Routes>
          <Route path="/pokemon" element={<Pokemons />}/>
          <Route path="/productos" element={<Productos />}/>
          <Route path="/usuarios" element={<Usuarios />}/>
      </Routes>
    </>
  )
}

export default App