# Guia de Configuracion - Football Store Frontend

## Prerequisitos

- Node.js 18 o superior
- npm o yarn
- Backend ejecutandose en `http://localhost:3001`

## Instalacion

1. **Instalar dependencias**
```bash
npm install
```

2. **Configurar variables de entorno**
```bash
# Copiar archivo de ejemplo
cp .env.example .env.local

# Editar .env.local con tus valores
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY=your-key-here
```

3. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

La aplicacion estara disponible en `http://localhost:3000`

## Estructura de Archivos Creados

### Componentes (`/components`)
- **Navbar.tsx** - Barra de navegacion principal con menu, busqueda y carrito
- **Footer.tsx** - Pie de pagina con links y newsletter
- **ProductCard.tsx** - Tarjeta de producto con imagen, precio y acciones
- **CartDrawer.tsx** - Drawer lateral que muestra el carrito de compras
- **Loading.tsx** - Componente de carga reutilizable
- **EmptyState.tsx** - Componente para estados vacios (sin productos, etc)
- **ProductBadge.tsx** - Badges de productos (nuevo, oferta, etc)

### Paginas (`/app`)

#### Tienda (`/app/store`)
- **page.tsx** - Home de la tienda con grid de productos, filtros y busqueda
- **[slug]/page.tsx** - Detalle de producto individual con galeria de imagenes
- **cart/page.tsx** - Vista completa del carrito de compras
- **checkout/page.tsx** - Proceso de checkout con formulario de envio

#### Autenticacion (`/app/auth`)
- **login/page.tsx** - Pagina de inicio de sesion
- **register/page.tsx** - Pagina de registro de usuarios

### Stores Zustand (`/lib/stores`)
- **authStore.ts** - Gestion de autenticacion y usuario
- **cartStore.ts** - Gestion del carrito de compras
- **productsStore.ts** - Gestion de productos y filtros
- **ordersStore.ts** - Gestion de pedidos

### Utilidades (`/lib`)
- **config/axios.ts** - Configuracion de axios con interceptores
- **utils/formatters.ts** - Funciones para formatear moneda, fechas, etc
- **validations/schemas.ts** - Esquemas de validacion con Yup
- **constants.ts** - Constantes de la aplicacion

### Estilos (`/styles`)
- **theme.ts** - Tema personalizado de Material-UI (negro y dorado)
- **globals.css** - Estilos globales y de Swiper

## Funcionalidades Implementadas

### Autenticacion
- Login con email y password
- Registro de nuevos usuarios
- Gestion de sesion con JWT
- Persistencia de autenticacion

### Productos
- Listado de productos con paginacion
- Filtros por categoria
- Busqueda de productos
- Detalle de producto con galeria
- Productos destacados y en oferta
- Selector de variantes
- Control de stock

### Carrito
- Agregar/eliminar productos
- Actualizar cantidades
- Persistencia del carrito
- Drawer lateral para vista rapida
- Pagina completa del carrito
- Calculo de subtotales y envio

### Checkout
- Formulario de datos del cliente
- Formulario de direccion de envio
- Resumen del pedido
- Validacion de formularios
- Integracion con MercadoPago

### UI/UX
- Diseno responsive (mobile, tablet, desktop)
- Tema oscuro elegante (negro y dorado)
- Animaciones suaves
- Loading states
- Error handling
- Notificaciones toast
- Breadcrumbs de navegacion

## Uso de Componentes

### Navbar
```tsx
import Navbar from '@/components/Navbar';

<Navbar onCartOpen={() => setCartOpen(true)} />
```

### ProductCard
```tsx
import ProductCard from '@/components/ProductCard';

<ProductCard product={product} />
```

### CartDrawer
```tsx
import CartDrawer from '@/components/CartDrawer';

<CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
```

### Loading
```tsx
import Loading from '@/components/Loading';

<Loading message="Cargando productos..." fullScreen />
```

## Uso de Stores

### Auth Store
```tsx
import { useAuthStore } from '@/lib/stores/authStore';

const { user, isAuthenticated, setAuth, logout } = useAuthStore();
```

### Cart Store
```tsx
import { useCartStore } from '@/lib/stores/cartStore';

const { cart, addItem, removeItem, updateQuantity, getTotal } = useCartStore();
```

### Products Store
```tsx
import { useProductsStore } from '@/lib/stores/productsStore';

const { products, fetchProducts, setFilters } = useProductsStore();
```

## Integracion con Backend

El frontend espera los siguientes endpoints del backend:

### Auth
- `POST /auth/login` - Inicio de sesion
- `POST /auth/register` - Registro

### Productos
- `GET /products` - Listado (con filtros y paginacion)
- `GET /products/slug/:slug` - Detalle por slug
- `GET /categories` - Categorias

### Carrito
- `GET /cart` - Obtener carrito
- `POST /cart/items` - Agregar item
- `PATCH /cart/items/:id` - Actualizar cantidad
- `DELETE /cart/items/:id` - Eliminar item
- `DELETE /cart` - Limpiar carrito

### Ordenes
- `POST /orders` - Crear orden
- `GET /orders` - Listado de ordenes del usuario

### Pagos
- `POST /payments/create-preference` - Crear preferencia de MercadoPago

## Personalizacion del Tema

Para cambiar los colores del tema, edita `/styles/theme.ts`:

```typescript
primary: {
  main: '#000000', // Negro
},
secondary: {
  main: '#FFD700', // Dorado
},
```

## Proximos Pasos

1. Implementar panel de administracion
2. Agregar sistema de reviews
3. Implementar wishlist (favoritos)
4. Agregar historial de pedidos
5. Implementar perfil de usuario editable
6. Agregar comparacion de productos
7. Implementar sistema de cupones
8. Agregar notificaciones en tiempo real

## Troubleshooting

### Error: Cannot connect to backend
- Verifica que el backend este ejecutandose en el puerto correcto
- Revisa la variable `NEXT_PUBLIC_API_URL` en `.env.local`

### Error: Module not found
- Ejecuta `npm install` nuevamente
- Elimina `node_modules` y `.next`, luego reinstala

### Error: Hydration mismatch
- Verifica que no haya diferencias entre servidor y cliente
- Usa `'use client'` en componentes que usen hooks del navegador

### Problemas con Swiper
- Los estilos de Swiper se importan en `globals.css`
- Verifica que todas las dependencias esten instaladas

## Soporte

Para reportar bugs o solicitar features, crea un issue en el repositorio.
