import express from 'express';
import { getDB } from '../database/init.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Crear pedido
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { delivery_address, delivery_fee = 2.99 } = req.body;
    const db = await getDB();

    // Obtener items del carrito
    const cartItems = await db.all(
      `SELECT ci.*, p.price FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = ?`,
      [req.userId]
    );

    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'El carrito está vacío' });
    }

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) + delivery_fee;

    // Crear orden
    const orderResult = await db.run(
      'INSERT INTO orders (user_id, total, delivery_address, delivery_fee, status) VALUES (?, ?, ?, ?, ?)',
      [req.userId, total, delivery_address, delivery_fee, 'pending']
    );

    // Agregar items a la orden
    for (const item of cartItems) {
      await db.run(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderResult.lastID, item.product_id, item.quantity, item.price]
      );
    }

    // Limpiar carrito
    await db.run('DELETE FROM cart_items WHERE user_id = ?', [req.userId]);

    res.json({ id: orderResult.lastID, total, status: 'pending' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener órdenes del usuario
router.get('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDB();
    const orders = await db.all(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.userId]
    );

    // Obtener items de cada orden
    for (let order of orders) {
      order.items = await db.all(
        `SELECT oi.*, p.name, p.image_url FROM order_items oi
         JOIN products p ON oi.product_id = p.id
         WHERE oi.order_id = ?`,
        [order.id]
      );
    }

    res.json(orders);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener una orden
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDB();
    const order = await db.get(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (!order) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    order.items = await db.all(
      `SELECT oi.*, p.name, p.image_url FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [order.id]
    );

    res.json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;