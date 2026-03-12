import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '../../database.db');

let db = null;

export async function initDB() {
  if (db) return db;

  db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });

  await db.exec('PRAGMA foreign_keys = ON');

  // Crear tablas
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      phone TEXT,
      address TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      category_id INTEGER NOT NULL,
      image_url TEXT,
      available INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      total REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      delivery_address TEXT,
      delivery_fee REAL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    );

    CREATE TABLE IF NOT EXISTS cart_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (product_id) REFERENCES products(id),
      UNIQUE(user_id, product_id)
    );
  `);

  // Insertar categorías de ejemplo
  const categoryCount = await db.get('SELECT COUNT(*) as count FROM categories');
  if (categoryCount.count === 0) {
    await db.run('INSERT INTO categories (name, description) VALUES (?, ?)', ['Hamburguesas', 'Nuestras deliciosas hamburguesas']);
    await db.run('INSERT INTO categories (name, description) VALUES (?, ?)', ['Papas', 'Papas fritas crujientes']);
    await db.run('INSERT INTO categories (name, description) VALUES (?, ?)', ['Bebidas', 'Bebidas frías y calientes']);
    await db.run('INSERT INTO categories (name, description) VALUES (?, ?)', ['Postres', 'Deliciosos postres']);
  }

  // Insertar productos de ejemplo
  const productCount = await db.get('SELECT COUNT(*) as count FROM products');
  if (productCount.count === 0) {
    await db.run(
      'INSERT INTO products (name, description, price, category_id, image_url) VALUES (?, ?, ?, ?, ?)',
      ['Hamburguesa Clásica', 'Pan, carne, lechuga, tomate, cebolla', 5.99, 1, 'https://via.placeholder.com/300x200?text=Hamburguesa+Clasica']
    );
    await db.run(
      'INSERT INTO products (name, description, price, category_id, image_url) VALUES (?, ?, ?, ?, ?)',
      ['Hamburguesa Doble', 'Pan, doble carne, queso, lechuga, tomate', 7.99, 1, 'https://via.placeholder.com/300x200?text=Hamburguesa+Doble']
    );
    await db.run(
      'INSERT INTO products (name, description, price, category_id, image_url) VALUES (?, ?, ?, ?, ?)',
      ['Papas Pequeñas', 'Porción pequeña de papas fritas', 2.99, 2, 'https://via.placeholder.com/300x200?text=Papas+Pequenas']
    );
    await db.run(
      'INSERT INTO products (name, description, price, category_id, image_url) VALUES (?, ?, ?, ?, ?)',
      ['Papas Medianas', 'Porción mediana de papas fritas', 3.99, 2, 'https://via.placeholder.com/300x200?text=Papas+Medianas']
    );
    await db.run(
      'INSERT INTO products (name, description, price, category_id, image_url) VALUES (?, ?, ?, ?, ?)',
      ['Coca Cola', 'Refresco de 350ml', 1.99, 3, 'https://via.placeholder.com/300x200?text=Coca+Cola']
    );
    await db.run(
      'INSERT INTO products (name, description, price, category_id, image_url) VALUES (?, ?, ?, ?, ?)',
      ['Helado', 'Delicioso helado de vainilla', 2.99, 4, 'https://via.placeholder.com/300x200?text=Helado']
    );
  }

  console.log('✅ Base de datos inicializada');
  return db;
}

export async function getDB() {
  if (!db) {
    await initDB();
  }
  return db;
}