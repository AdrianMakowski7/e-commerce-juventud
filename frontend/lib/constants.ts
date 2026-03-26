// App Configuration
export const APP_NAME = 'Football Store';
export const APP_DESCRIPTION = 'Official merchandise store for your favorite football team';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// API Configuration
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Pagination
export const PRODUCTS_PER_PAGE = 12;
export const ORDERS_PER_PAGE = 10;

// Shipping
export const FREE_SHIPPING_THRESHOLD = 50000; // $50,000 ARS
export const DEFAULT_SHIPPING_COST = 5000; // $5,000 ARS

// Order Status
export const ORDER_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED',
} as const;

export const ORDER_STATUS_LABELS = {
  PENDING: 'Pendiente',
  PROCESSING: 'En Proceso',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregado',
  CANCELLED: 'Cancelado',
  REFUNDED: 'Reembolsado',
} as const;

export const ORDER_STATUS_COLORS = {
  PENDING: 'warning',
  PROCESSING: 'info',
  SHIPPED: 'primary',
  DELIVERED: 'success',
  CANCELLED: 'error',
  REFUNDED: 'default',
} as const;

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  PAID: 'PAID',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
  CANCELLED: 'CANCELLED',
} as const;

export const PAYMENT_STATUS_LABELS = {
  PENDING: 'Pendiente',
  PROCESSING: 'Procesando',
  PAID: 'Pagado',
  FAILED: 'Fallido',
  REFUNDED: 'Reembolsado',
  CANCELLED: 'Cancelado',
} as const;

export const PAYMENT_STATUS_COLORS = {
  PENDING: 'warning',
  PROCESSING: 'info',
  PAID: 'success',
  FAILED: 'error',
  REFUNDED: 'default',
  CANCELLED: 'default',
} as const;

// Product
export const NEW_PRODUCT_DAYS = 7; // Products created in the last 7 days are considered "new"
export const LOW_STOCK_THRESHOLD = 10;

// Image Placeholders
export const PLACEHOLDER_PRODUCT_IMAGE = 'https://placehold.co/400x400/000000/FFD700?text=Product';
export const PLACEHOLDER_CATEGORY_IMAGE = 'https://placehold.co/600x400/000000/FFD700?text=Category';
export const PLACEHOLDER_USER_AVATAR = 'https://placehold.co/100x100/000000/FFD700?text=User';

// Social Media
export const SOCIAL_MEDIA = {
  facebook: 'https://facebook.com/footballstore',
  instagram: 'https://instagram.com/footballstore',
  twitter: 'https://twitter.com/footballstore',
  youtube: 'https://youtube.com/footballstore',
} as const;

// Contact
export const CONTACT_EMAIL = 'info@footballstore.com';
export const CONTACT_PHONE = '+54 11 1234-5678';
export const CONTACT_ADDRESS = 'Buenos Aires, Argentina';

// Currency
export const CURRENCY = 'ARS';
export const CURRENCY_SYMBOL = '$';
export const CURRENCY_LOCALE = 'es-AR';

// Date Format
export const DATE_FORMAT = 'dd/MM/yyyy';
export const DATETIME_FORMAT = 'dd/MM/yyyy HH:mm';

// Error Messages
export const ERROR_MESSAGES = {
  GENERIC: 'Ocurrio un error inesperado',
  NETWORK: 'Error de conexion. Verifica tu internet',
  UNAUTHORIZED: 'No tienes permisos para realizar esta accion',
  NOT_FOUND: 'El recurso solicitado no existe',
  VALIDATION: 'Por favor verifica los datos ingresados',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Inicio de sesion exitoso',
  REGISTER: 'Registro exitoso',
  LOGOUT: 'Sesion cerrada',
  ADD_TO_CART: 'Producto agregado al carrito',
  REMOVE_FROM_CART: 'Producto eliminado del carrito',
  UPDATE_CART: 'Carrito actualizado',
  ORDER_CREATED: 'Pedido creado exitosamente',
  PROFILE_UPDATED: 'Perfil actualizado',
  PASSWORD_CHANGED: 'Contrasena cambiada',
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  STORE: '/store',
  CART: '/store/cart',
  CHECKOUT: '/store/checkout',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  PROFILE: '/profile',
  ORDERS: '/orders',
  ADMIN: '/admin',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH: 'auth-storage',
  CART: 'cart-storage',
  THEME: 'theme-mode',
} as const;
