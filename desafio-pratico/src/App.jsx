import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home/Home';
import Contato from './pages/Contato/Contato';
import Produtos from './pages/Produtos/Produtos';
// importar houme 
//importar casa

function App() {
  return (
    /*
    1. BrowserRouter: O componente "pot" que habilita a navegação no sua aplicação,
        conectando a URL do navegador do sistema de rotas do React Router.
    */
    <BrowserRouter>
      <div className="layout">
        {/*
        2. NavLink: Usado para criar links de navegação.
            Diferente da tag<a>, ele não recarrega a página interna.
            A propriedade 'isActive" permite mudar o estilo do link quando ele está ativo.
        */}
        <nav className="navbar">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/contato" className={({ isActive }) => isActive ? 'active' : ''}>Contato</NavLink>
          <NavLink to="/produtos" className={({ isActive }) => isActive ? 'active' : ''}>Produtos</NavLink>
        </nav>

        <main className="content">
          {/*
          3. Routes: Funcionam com um "gerenciador" que analisa a URL atual
          e decide qual componente deve ser exibido.
          */}
          <Routes>
         {/* 4. Route: Define um caminho (path) e o componente (element) que deve aparecer.
         path="/" é a página inicial.
         */}
            <Route path="/" element={<Home />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/produtos" element={<Produtos />} />
          </Routes>
        </main>
     
     <footer className="footer">
      <p>&copy; 2026 - Guia de React Router</p>
     </footer>
     </div>
    </BrowserRouter>
  );

}

export default App;

  
