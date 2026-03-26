# ⚽ Football Team Store - E-Commerce Platform

Plataforma de e-commerce completa para tienda oficial de equipo de fútbol. Diseño moderno inspirado en Juventus y PSG, con panel de administración, integración de MercadoPago y sistema completo de gestión de productos y pedidos.

![Stack](https://img.shields.io/badge/Stack-NestJS%20%7C%20Next.js%20%7C%20PostgreSQL-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Características Principales

### 🛍️ Tienda Pública
- Catálogo de productos con filtros avanzados
- Búsqueda en tiempo real
- Página de producto individual con galería de imágenes
- Sistema de variantes (tallas, colores, etc.)
- Carrito de compras persistente
- Proceso de checkout optimizado
- Integración con MercadoPago
- Diseño responsive y moderno

### 👨‍💼 Panel de Administración
- Dashboard con estadísticas en tiempo real
- Gestión completa de productos (CRUD)
- Gestión de categorías jerárquicas
- Gestión de órdenes y pedidos
- Actualización de estados de pedidos
- Carga de imágenes
- Configuración de la tienda
- Analytics de productos

### 💳 Pagos
- Integración completa con MercadoPago
- Soporte para múltiples métodos de pago
- Webhooks para actualización automática de estados
- Gestión de pagos fallidos y reembolsos

### 🎨 Diseño
- Tema moderno inspirado en sitios deportivos premium (Juventus, PSG)
- Paleta de colores: Negro, Dorado, Blanco
- Componentes con Material-UI
- Animaciones y transiciones fluidas
- Optimizado para mobile y desktop

## 🛠️ Stack Tecnológico

### Backend
- **NestJS 10** - Framework Node.js
- **Prisma ORM** - ORM moderno para TypeScript
- **PostgreSQL** - Base de datos
- **JWT** - Autenticación
- **MercadoPago SDK** - Pagos
- **Swagger/OpenAPI** - Documentación de API
- **TypeScript** - Tipado estático

### Frontend
- **Next.js 15** - Framework React (App Router)
- **Material-UI (MUI)** - Componentes UI
- **Zustand** - Gestión de estado
- **Axios** - Cliente HTTP
- **Formik + Yup** - Formularios y validación
- **Notistack** - Notificaciones
- **TypeScript** - Tipado estático

## 📦 Instalación

### Prerrequisitos
- Node.js 18+ y npm
- PostgreSQL 14+
- Cuenta de MercadoPago (para pagos)

### 1. Clonar el Repositorio
```bash
git clone <repository-url>
cd E-commerce\ 1.00
```

### 2. Configurar Backend

```bash
cd backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
```

Editar `.env` con tus credenciales:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/football_store?schema=public"
JWT_SECRET="tu-clave-secreta-muy-segura"
JWT_EXPIRES_IN="7d"
MERCADOPAGO_PUBLIC_KEY="tu-public-key-de-mercadopago"
MERCADOPAGO_ACCESS_TOKEN="tu-access-token-de-mercadopago"
PORT=3001
FRONTEND_URL="http://localhost:3000"
```

```bash
# Generar cliente de Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate

# Poblar base de datos con datos de ejemplo
npm run prisma:seed

# Iniciar servidor de desarrollo
npm run start:dev
```

El backend estará corriendo en `http://localhost:3001`
Documentación API: `http://localhost:3001/api`

### 3. Configurar Frontend

```bash
cd ../frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
```

Editar `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY=tu-public-key-de-mercadopago
```

```bash
# Iniciar servidor de desarrollo
npm run dev
```

El frontend estará corriendo en `http://localhost:3000`

## 🎮 Uso

### Credenciales de Prueba

Después de ejecutar el seed, puedes usar estas credenciales:

**Administrador:**
- Email: `admin@footballstore.com`
- Password: `admin123`

**Usuario Regular:**
- Email: `user@example.com`
- Password: `admin123`

### Acceso a las Secciones

- **Tienda:** `http://localhost:3000/store`
- **Admin Panel:** `http://localhost:3000/admin` (requiere login de admin)
- **Login:** `http://localhost:3000/auth/login`
- **Registro:** `http://localhost:3000/auth/register`

## 📁 Estructura del Proyecto

```
E-commerce 1.00/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # Schema de la base de datos
│   │   └── seed.ts            # Datos de ejemplo
│   ├── src/
│   │   ├── common/            # Módulos compartidos (Prisma, etc)
│   │   ├── modules/
│   │   │   ├── auth/          # Autenticación y autorización
│   │   │   ├── products/      # Gestión de productos
│   │   │   ├── categories/    # Gestión de categorías
│   │   │   ├── cart/          # Carrito de compras
│   │   │   ├── orders/        # Gestión de órdenes
│   │   │   ├── payments/      # MercadoPago
│   │   │   ├── statistics/    # Analytics y estadísticas
│   │   │   └── upload/        # Carga de imágenes
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
│
├── frontend/
│   ├── app/
│   │   ├── admin/             # Panel de administración
│   │   ├── store/             # Tienda pública
│   │   ├── auth/              # Login/Register
│   │   └── layout.tsx
│   ├── components/            # Componentes reutilizables
│   ├── lib/
│   │   ├── stores/            # Zustand stores
│   │   ├── config/            # Configuración (axios, etc)
│   │   └── validations/       # Schemas de validación
│   ├── interfaces/            # TypeScript interfaces
│   ├── styles/
│   │   └── theme.ts           # Tema de Material-UI
│   └── package.json
│
├── SETUP.md                   # Guía de setup
└── README.md                  # Este archivo
```

## 🔑 Funcionalidades Clave

### Productos
- Crear, editar, eliminar productos
- Gestión de imágenes múltiples
- Sistema de variantes (tallas, colores)
- Control de inventario
- Categorización
- Tags y SEO
- Productos destacados y en oferta

### Órdenes
- Creación automática de órdenes
- Tracking de estados
- Historial completo
- Notas del cliente y admin
- Actualización de inventario automática

### Pagos
- Integración completa con MercadoPago
- Checkout seguro
- Webhooks para actualizaciones
- Soporte para tarjetas, efectivo, transferencias

### Analytics
- Dashboard con métricas clave
- Productos más vendidos
- Gráficos de ventas
- Alertas de stock bajo

## 🔐 Seguridad

- Autenticación con JWT
- Protección de rutas admin
- Validación de datos con class-validator
- Sanitización de inputs
- CORS configurado
- Passwords hasheados con bcrypt

## 🚀 Deployment

### Backend

Recomendado: Railway, Render, o Heroku

```bash
npm run build
npm run start:prod
```

### Frontend

Recomendado: Vercel o Netlify

```bash
npm run build
npm run start
```

### Base de Datos

Recomendado: Railway, Supabase, o Neon

## 📝 API Documentation

Una vez el backend esté corriendo, accede a:
```
http://localhost:3001/api
```

Para ver la documentación completa de Swagger con todos los endpoints disponibles.

## 🎨 Personalización

### Cambiar Colores del Tema

Edita `frontend/styles/theme.ts`:

```typescript
const theme = createTheme({
  palette: {
    primary: {
      main: '#TU_COLOR',  // Color principal
    },
    secondary: {
      main: '#TU_COLOR',  // Color secundario
    },
  },
});
```

### Configurar Información de la Tienda

En el panel de admin, ve a "Configuración" para:
- Cambiar nombre de la tienda
- Subir logo
- Configurar colores
- Configurar redes sociales
- Configurar costos de envío

## 📊 Modelos de Datos

### Product
- Información básica (nombre, descripción, precio)
- Imágenes múltiples
- Variantes con atributos personalizables
- Control de inventario
- SEO metadata
- Analytics

### Order
- Información del cliente
- Items del pedido
- Estado y tracking
- Información de pago
- Dirección de envío

### Category
- Estructura jerárquica
- Imagen y descripción
- Ordenamiento personalizable

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📧 Contacto

Para preguntas o soporte, contacta a [tu-email@example.com]

## 🙏 Agradecimientos

- Inspiración de diseño: Juventus FC, Paris Saint-Germain
- Material-UI por los componentes
- NestJS y Next.js por los frameworks

---

Hecho con ⚽ y 💻
