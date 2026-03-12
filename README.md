# 🍔 Hamburguesas Fer - App de Comida Rápida con Servicio a Domicilio

Una aplicación web completa para un restaurante de comida rápida con servicio de entrega a domicilio, construida con **Node.js/Express**, **SQLite** y **React**.

## 🚀 Características

- ✅ Autenticación de usuarios (Registro/Login)
- ✅ Catálogo de productos con categorías
- ✅ Carrito de compras persistente
- ✅ Sistema de pedidos
- ✅ Seguimiento de pedidos en tiempo real
- ✅ Gestión de perfil de usuario
- ✅ Dirección de entrega predeterminada
- ✅ Cálculo automático de costos de envío

## 📁 Estructura del Proyecto

```
hamburguesas-fer/
├── backend/
│   ├── src/
│   │   ├── index.js
│   │   ├── database/
│   │   │   └── init.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── routes/
│   │       ├── auth.js
│   │       ├── products.js
│   │       ├── cart.js
│   │       └── orders.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   └── pages/
│   │       ├── Home.jsx
│   │       ├── Menu.jsx
│   │       ├── Cart.jsx
│   │       ├── Orders.jsx
│   │       ├── Profile.jsx
│   │       ├── Login.jsx
│   │       ├── Register.jsx
│   │       └── *.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── package.json
```

## ⚙️ Instalación

### Requisitos previos
- Node.js 16+
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/hamburguesas-fer.git
cd hamburguesas-fer
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cd backend
cp .env.example .env
```

Edita `backend/.env` y cambia:
```
JWT_SECRET=tu_secreto_muy_seguro_aqui
PORT=5000
NODE_ENV=development
DATABASE_PATH=./database.db
```

4. **Iniciar la aplicación en modo desarrollo**

Desde la raíz del proyecto:
```bash
npm run dev
```

Esto iniciará tanto el backend (puerto 5000) como el frontend (puerto 3000) simultáneamente.

O por separado:
```bash
# Terminal 1 - Backend
npm run backend:dev

# Terminal 2 - Frontend
npm run frontend:dev
```

## 🌐 Acceso a la aplicación

- **Frontend**: http://localhost:3000
- **API Backend**: http://localhost:5000
- **Documentación API**: Ver sección de rutas abajo

## 📡 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/profile` - Obtener perfil (requiere token)
- `PUT /api/auth/profile` - Actualizar perfil (requiere token)

### Productos
- `GET /api/products` - Obtener todos los productos
- `GET /api/products?category_id=1` - Filtrar por categoría
- `GET /api/products/:id` - Obtener un producto
- `GET /api/products/categories` - Obtener categorías

### Carrito
- `GET /api/cart` - Obtener carrito del usuario (requiere token)
- `POST /api/cart/add` - Agregar producto al carrito (requiere token)
- `PUT /api/cart/:id` - Actualizar cantidad (requiere token)
- `DELETE /api/cart/:id` - Eliminar del carrito (requiere token)
- `DELETE /api/cart` - Vaciar carrito (requiere token)

### Pedidos
- `POST /api/orders` - Crear nuevo pedido (requiere token)
- `GET /api/orders` - Obtener pedidos del usuario (requiere token)
- `GET /api/orders/:id` - Obtener detalle del pedido (requiere token)

## 🔐 Autenticación

La API usa **JWT (JSON Web Tokens)** para la autenticación. 

Para usar endpoints protegidos, incluye el token en el header:
```
Authorization: Bearer <tu_token>
```

## 💾 Base de Datos

La aplicación usa **SQLite** con las siguientes tablas:

- **users** - Información de usuarios
- **categories** - Categorías de productos
- **products** - Catálogo de productos
- **orders** - Pedidos realizados
- **order_items** - Ítems de cada pedido
- **cart_items** - Artículos en el carrito

## 🛠️ Scripts disponibles

En la raíz del proyecto:

```bash
npm run dev              # Iniciar frontend y backend
npm run backend:dev      # Solo backend
npm run frontend:dev     # Solo frontend
npm run build            # Build para producción
npm run backend:build    # Build backend
npm run frontend:build   # Build frontend
```

## 🎨 Tecnologías utilizadas

### Backend
- **Express.js** - Framework web
- **SQLite** - Base de datos
- **JWT** - Autenticación
- **bcryptjs** - Encriptación de contraseñas
- **CORS** - Control de acceso

### Frontend
- **React 18** - Librería UI
- **React Router** - Navegación
- **Axios** - Cliente HTTP
- **Vite** - Build tool
- **CSS3** - Estilos

## 📝 Ejemplos de uso

### Registrar un usuario
```javascript
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123",
  "phone": "+1234567890"
}
```

### Agregar producto al carrito
```javascript
POST http://localhost:5000/api/cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "product_id": 1,
  "quantity": 2
}
```

### Crear pedido
```javascript
POST http://localhost:5000/api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "delivery_address": "Calle Principal 123, Apt 4B",
  "delivery_fee": 2.99
}
```

## 🚀 Deploy

### Opción 1: Heroku
1. Crea cuenta en Heroku
2. Instala Heroku CLI
3. Desde la raíz del proyecto:
```bash
heroku create hamburguesas-fer
heroku config:set JWT_SECRET=tu_secreto_seguro
git push heroku main
```

### Opción 2: Vercel (Frontend) + Railway (Backend)
Ver documentación específica para cada plataforma.

## 📞 Soporte

Para reportar bugs o sugerir mejoras, abre un issue en GitHub.

## 📄 Licencia

MIT License - siéntete libre de usar este proyecto como desees.

## 👨‍💻 Autor

Creado con ❤️ por [Raymondevil](https://github.com/Raymondevil)

---

**¡Gracias por usar Hamburguesas Fer! Que disfrutes la experiencia de programación 🚀🍔**