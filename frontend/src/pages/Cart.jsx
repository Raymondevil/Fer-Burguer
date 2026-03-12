import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

export default function Cart() {
  const { cart, loading, updateCartItem, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [deliveryFee] = useState(2.99);
  const [deliveryAddress, setDeliveryAddress] = useState(user?.address || '');

  if (!user) {
    return (
      <div className="container">
        <div className="card">
          <p>Por favor inicia sesión para ver tu carrito</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="container"><p>Cargando carrito...</p></div>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container">
        <div className="card">
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos desde el menú</p>
        </div>
      </div>
    );
  }

  const total = cart.total + deliveryFee;

  const handleCheckout = async () => {
    if (!deliveryAddress.trim()) {
      alert('Por favor ingresa la dirección de entrega');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          delivery_address: deliveryAddress,
          delivery_fee: deliveryFee,
        }),
      });

      if (response.ok) {
        const order = await response.json();
        alert('Pedido creado exitosamente');
        navigate(`/orders`);
      } else {
        alert('Error al crear el pedido');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al crear el pedido');
    }
  };

  return (
    <div className="container cart-container">
      <h1>Mi Carrito</h1>

      <div className="cart-content">
        <div className="cart-items">
          {cart.items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image_url} alt={item.name} />
              <div className="item-details">
                <h3>{item.name}</h3>
                <p className="price">${item.price.toFixed(2)}</p>
              </div>
              <div className="item-controls">
                <button
                  onClick={() => updateCartItem(item.id, item.quantity - 1)}
                  className="btn-control"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateCartItem(item.id, item.quantity + 1)}
                  className="btn-control"
                >
                  +
                </button>
              </div>
              <span className="item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="btn-remove"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Resumen del Pedido</h2>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${cart.total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Envío:</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="form-group">
            <label>Dirección de Entrega</label>
            <textarea
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Ingresa la dirección completa"
              rows="3"
            />
          </div>

          <button onClick={handleCheckout} className="btn btn-primary btn-block">
            Confirmar Pedido
          </button>
          <button
            onClick={clearCart}
            className="btn btn-secondary btn-block"
            style={{ marginTop: '10px' }}
          >
            Vaciar Carrito
          </button>
        </div>
      </div>
    </div>
  );
}