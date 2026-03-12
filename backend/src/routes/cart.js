import express from 'express';
import { getDB } from '../database/init.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Obtener carrito
router.get('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDB();
    const items = await db.all(
      `SELECT ci.id, ci.quantity, p.id as product_id, p.name, p.price, p.image_url
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = ?`,
      [req.userId]
    );

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    res.json({ items, total });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Agregar al carrito
router.post('/add', authMiddleware, async (req, res) => {
  try {
    const { product_id, quantity } = req.body;
    const db = await getDB();

    const product = await db.get('SELECT * FROM products WHERE id = ?', [product_id]);

    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    const existing = await db.get(
      'SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?',
      [req.userId, product_id]
    );

    if (existing) {
      await db.run(
        'UPDATE cart_items SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?',
        [quantity, req.userId, product_id]
      );
    } else {
      await db.run(
        'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)',
        [req.userId, product_id, quantity]
      );
    }

    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Actualizar cantidad en carrito
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { quantity } = req.body;
    const db = await getDB();

    if (quantity <= 0) {
      await db.run('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [req.params.id, req.userId]);
    } else {
      await db.run('UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?', [quantity, req.params.id, req.userId]);
    }

    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar del carrito
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDB();
    await db.run('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [req.params.id, req.userId]);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Limpiar carrito
router.delete('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDB();
    await db.run('DELETE FROM cart_items WHERE user_id = ?', [req.userId]);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;