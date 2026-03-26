# Football Store E-Commerce

## Estructura del Proyecto

Este proyecto es un e-commerce completo para una tienda de un equipo de fútbol, con diseño moderno inspirado en Juventus y PSG.

### Backend (NestJS + Prisma + PostgreSQL)
- **Auth**: Sistema de autenticación con JWT
- **Products**: Gestión de productos, variantes e imágenes
- **Categories**: Categorías jerárquicas de productos
- **Orders**: Gestión de órdenes y pedidos
- **Payments**: Integración con MercadoPago
- **Cart**: Carrito de compras persistente
- **Statistics**: Dashboard con estadísticas y analytics
- **Upload**: Gestión de carga de imágenes

### Frontend (Next.js 15 + Material-UI + Zustand)
- **Store**: Tienda pública con catálogo, productos y checkout
- **Admin Panel**: Panel de administración completo
- **Design**: Diseño moderno inspirado en sitios deportivos premium

## Setup Inicial

### 1. Backend

```bash
cd backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# Generar cliente de Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate

# Iniciar servidor de desarrollo
npm run start:dev
```

### 2. Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con la URL del backend

# Iniciar servidor de desarrollo
npm run dev
```

## Características Principales

### Admin Panel
- Dashboard con estadísticas de ventas
- Gestión de productos (CRUD completo)
- Gestión de categorías
- Gestión de órdenes
- Configuración de la tienda
- Upload de imágenes

### Tienda Pública
- Catálogo de productos con filtros
- Vista detallada de productos
- Carrito de compras
- Checkout con MercadoPago
- Búsqueda de productos
- Responsive design

### Integración MercadoPago
- Checkout con preferencias
- Webhooks para actualizar estado de pagos
- Soporte para múltiples métodos de pago

## Próximos Pasos

1. Completar todos los módulos del backend (en progreso)
2. Crear el frontend con Next.js
3. Implementar el diseño moderno
4. Integrar MercadoPago completamente
5. Agregar analytics y estadísticas
6. Testing y deployment

## Stack Tecnológico

**Backend:**
- NestJS 10
- Prisma ORM
- PostgreSQL
- JWT Authentication
- MercadoPago SDK
- Swagger/OpenAPI

**Frontend:**
- Next.js 15 (App Router)
- Material-UI (MUI)
- Zustand (State Management)
- Axios
- TypeScript
- Formik + Yup (Forms & Validation)
