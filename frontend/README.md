# Football Store - Frontend

Frontend de la tienda de e-commerce desarrollado con Next.js 15, TypeScript, Material-UI y Zustand.

## Tecnologias Utilizadas

- **Next.js 15** - Framework de React para produccion
- **TypeScript** - Tipado estatico
- **Material-UI (MUI)** - Componentes UI
- **Zustand** - Gestion de estado global
- **Formik + Yup** - Formularios y validacion
- **Axios** - Cliente HTTP
- **Notistack** - Notificaciones toast
- **Swiper** - Carruseles de imagenes

## Estructura del Proyecto

```
frontend/
├── app/
│   ├── auth/
│   │   ├── login/page.tsx          # Pagina de inicio de sesion
│   │   └── register/page.tsx       # Pagina de registro
│   ├── store/
│   │   ├── [slug]/page.tsx         # Detalle de producto
│   │   ├── cart/page.tsx           # Carrito de compras
│   │   ├── checkout/page.tsx       # Proceso de checkout
│   │   └── page.tsx                # Home de la tienda
│   ├── layout.tsx                  # Layout principal
│   └── page.tsx                    # Redireccion a /store
├── components/
│   ├── Navbar.tsx                  # Barra de navegacion
│   ├── Footer.tsx                  # Pie de pagina
│   ├── ProductCard.tsx             # Card de producto
│   └── CartDrawer.tsx              # Drawer del carrito
├── lib/
│   ├── config/
│   │   └── axios.ts                # Configuracion de axios
│   ├── stores/
│   │   ├── authStore.ts            # Store de autenticacion
│   │   ├── cartStore.ts            # Store del carrito
│   │   ├── productsStore.ts        # Store de productos
│   │   └── ordersStore.ts          # Store de pedidos
│   └── utils/
│       └── formatters.ts           # Utilidades de formato
├── interfaces/
│   └── index.ts                    # Interfaces TypeScript
└── styles/
    └── theme.ts                    # Tema de Material-UI

```

## Componentes Principales

### Navbar
- Header responsive con logo y menu
- Buscador de productos
- Menu de categorias
- Icono de carrito con contador
- Menu de usuario autenticado
- Drawer mobile

### ProductCard
- Card elegante con imagen del producto
- Badges de "NUEVO", "OFERTA", etc.
- Precio con descuento si aplica
- Boton de agregar al carrito
- Hover effects

### CartDrawer
- Drawer lateral que muestra el carrito
- Lista de productos con imagen y cantidad
- Controles para modificar cantidad
- Boton de eliminar producto
- Total y boton de checkout

### Footer
- Footer moderno con links
- Seccion de newsletter
- Redes sociales
- Informacion de contacto

## Paginas

### /store
- Home de la tienda
- Hero section
- Filtros por categoria
- Grid de productos con paginacion
- Busqueda y filtros

### /store/[slug]
- Detalle del producto
- Galeria de imagenes con thumbnails
- Informacion completa
- Selector de variantes
- Selector de cantidad
- Productos relacionados

### /store/cart
- Vista completa del carrito
- Tabla de productos
- Resumen del pedido
- Informacion de envio
- Boton de checkout

### /store/checkout
- Formulario de datos del cliente
- Formulario de direccion de envio
- Resumen del pedido
- Integracion con MercadoPago

### /auth/login
- Formulario de inicio de sesion
- Validacion con Formik + Yup
- Redirecion segun rol de usuario

### /auth/register
- Formulario de registro
- Validacion de datos
- Creacion de cuenta

## Stores de Zustand

### authStore
- Gestion de autenticacion
- Usuario actual
- Token JWT
- Login/Logout

### cartStore
- Gestion del carrito
- Agregar/eliminar productos
- Actualizar cantidades
- Calcular totales

### productsStore
- Lista de productos
- Filtros y busqueda
- Paginacion
- Categorias

## Tema y Estilo

El tema esta inspirado en equipos como Juventus y PSG:
- **Colores primarios**: Negro (#000000)
- **Colores secundarios**: Dorado (#FFD700)
- **Tipografia**: Roboto, Helvetica, sans-serif
- **Border radius**: 8-12px
- **Transiciones suaves**
- **Hover effects elegantes**

## Variables de Entorno

Crear archivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Instalacion y Ejecucion

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build de produccion
npm run build

# Ejecutar produccion
npm start
```

## Integracion con Backend

El frontend se conecta al backend mediante axios. Los endpoints principales son:

- `POST /auth/login` - Inicio de sesion
- `POST /auth/register` - Registro de usuario
- `GET /products` - Listado de productos
- `GET /products/slug/:slug` - Detalle de producto
- `GET /categories` - Categorias
- `GET /cart` - Obtener carrito
- `POST /cart/items` - Agregar producto al carrito
- `PATCH /cart/items/:id` - Actualizar cantidad
- `DELETE /cart/items/:id` - Eliminar producto
- `POST /orders` - Crear orden
- `POST /payments/create-preference` - Crear preferencia de MercadoPago

## Caracteristicas

- Diseno responsive
- Autenticacion JWT
- Carrito persistente
- Busqueda y filtros
- Paginacion
- Integracion con MercadoPago
- Notificaciones toast
- Validacion de formularios
- Gestion de estado global
- Imagenes placeholder
- SEO friendly

## Proximos Pasos

- Agregar wishlist (favoritos)
- Reviews y ratings de productos
- Historial de pedidos
- Perfil de usuario
- Panel de administracion
- Filtros avanzados
- Comparacion de productos
