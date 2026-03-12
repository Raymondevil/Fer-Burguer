import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <div className="hero-content">
          <h1>🍔 Hamburguesas Fer</h1>
          <p>Las mejores hamburguesas y comida rápida con servicio a domicilio</p>
          <Link to="/menu" className="btn btn-primary btn-lg">
            Ver Menú
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <span className="icon">🚚</span>
          <h3>Entrega Rápida</h3>
          <p>Recibe tu pedido en 30 minutos o menos</p>
        </div>
        <div className="feature">
          <span className="icon">👨‍🍳</span>
          <h3>Comida Fresca</h3>
          <p>Preparada al momento con ingredientes de calidad</p>
        </div>
        <div className="feature">
          <span className="icon">💰</span>
          <h3>Precios Accesibles</h3>
          <p>Las mejores ofertas en tu área</p>
        </div>
      </section>
    </div>
  );
}