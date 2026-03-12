import { Routes, Route, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

function App() {
  const { user, logout } = useAuth();

  return (
    <div className="app">
      <nav className="navbar">
        <div className="container nav-content">
          <Link to="/" className="logo">
            🍔 Hamburguesas Fer
          </Link>
          <ul className="nav-links">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/menu">Menú</Link></li>
            <li><Link to="/cart">🛒 Carrito</Link></li>
            {user ? (
              <>
                <li><Link to="/orders">Mis Pedidos</Link></li>
                <li><Link to="/profile">👤 {user.name}</Link></li>
                <li><button onClick={logout} className="btn-logout">Salir</button></li>
              </>
            ) : (
              <>
                <li><Link to="/login">Iniciar Sesión</Link></li>
                <li><Link to="/register">Registrarse</Link></li>
              </>
            )}
          </ul>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Hamburguesas Fer - Servicio a Domicilio</p>
        </div>
      </footer>
    </div>
  );
}

export default App;