import express from 'express';
import { getDB } from '../database/init.js';

const router = express.Router();

// Obtener todas las categorías
router.get('/categories', async (req, res) => {
  try {
    const db = await getDB();
    const categories = await db.all('SELECT * FROM categories');
    res.json(categories);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener todos los productos
router.get('/', async (req, res) => {
  try {
    const db = await getDB();
    const { category_id } = req.query;

    let query = 'SELECT * FROM products WHERE available = 1';
    const params = [];

    if (category_id) {
      query += ' AND category_id = ?';
      params.push(category_id);
    }

    const products = await db.all(query, params);
    res.json(products);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener un producto
router.get('/:id', async (req, res) => {
  try {
    const db = await getDB();
    const product = await db.get('SELECT * FROM products WHERE id = ?', [req.params.id]);

    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;