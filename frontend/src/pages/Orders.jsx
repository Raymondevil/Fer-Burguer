import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Orders.css';

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error al obtener pedidos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container">
        <div className="card">
          <p>Por favor inicia sesión para ver tus pedidos</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="container"><p>Cargando pedidos...</p></div>;
  }

  if (orders.length === 0) {
    return (
      <div className="container">
        <h1>Mis Pedidos</h1>
        <div className="card">
          <p>No tienes pedidos aún</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'confirmed':
        return 'status-confirmed';
      case 'preparing':
        return 'status-preparing';
      case 'on_the_way':
        return 'status-on-the-way';
      case 'delivered':
        return 'status-delivered';
      default:
        return '';
    }
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'Pendiente',
      confirmed: 'Confirmado',
      preparing: 'Preparando',
      on_the_way: 'En camino',
      delivered: 'Entregado',
    };
    return labels[status] || status;
  };

  return (
    <div className="container">
      <h1>Mis Pedidos</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <h3>Pedido #{order.id}</h3>
                <p className="order-date">
                  {new Date(order.created_at).toLocaleDateString('es-ES', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <span className={`status ${getStatusColor(order.status)}`}>
                {getStatusLabel(order.status)}
              </span>
            </div>

            <div className="order-items">
              {order.items.map((item) => (
                <div key={item.id} className="order-item">
                  <span>{item.quantity}x</span>
                  <span>{item.name}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <div className="order-address">
                📍 {order.delivery_address}
              </div>
              <div className="order-total">
                <span>Total:</span>
                <span className="amount">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}