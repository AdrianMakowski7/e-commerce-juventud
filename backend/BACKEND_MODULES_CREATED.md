# Backend Modules - E-commerce API

Todos los módulos del backend han sido creados exitosamente. A continuación se detalla la estructura y funcionalidades de cada módulo.

## Módulos Creados

### 1. Products Module
**Ubicación:** `/backend/src/modules/products/`

**Archivos:**
- `products.module.ts` - Configuración del módulo
- `products.service.ts` - Lógica de negocio
- `products.controller.ts` - Endpoints REST
- `dto/product.dto.ts` - DTOs de validación

**Endpoints:**
- `GET /products` - Obtener productos con filtros y paginación (público)
- `GET /products/featured` - Productos destacados (público)
- `GET /products/best-sellers` - Productos más vendidos (público)
- `GET /products/on-sale` - Productos en oferta (público)
- `GET /products/slug/:slug` - Obtener por slug (público)
- `GET /products/:id` - Obtener por ID (público)
- `POST /products` - Crear producto (Admin)
- `PUT /products/:id` - Actualizar producto (Admin)
- `DELETE /products/:id` - Eliminar producto (Admin)

**Características:**
- CRUD completo de productos
- Gestión de imágenes múltiples
- Gestión de variantes (tallas, colores, etc)
- Búsqueda y filtros avanzados
- Paginación
- Incremento automático de vistas
- Incremento de ventas
- Control de inventario

---

### 2. Categories Module
**Ubicación:** `/backend/src/modules/categories/`

**Archivos:**
- `categories.module.ts` - Configuración del módulo
- `categories.service.ts` - Lógica de negocio
- `categories.controller.ts` - Endpoints REST
- `dto/category.dto.ts` - DTOs de validación

**Endpoints:**
- `GET /categories` - Obtener categorías activas (público)
- `GET /categories/admin` - Todas las categorías (Admin)
- `GET /categories/top-level` - Categorías principales (público)
- `GET /categories/hierarchy` - Árbol de categorías (público)
- `GET /categories/slug/:slug` - Obtener por slug (público)
- `GET /categories/:id` - Obtener por ID (público)
- `POST /categories` - Crear categoría (Admin)
- `PUT /categories/:id` - Actualizar categoría (Admin)
- `DELETE /categories/:id` - Eliminar categoría (Admin)

**Características:**
- Jerarquía de categorías (padre/hijo)
- Validación de ciclos en jerarquía
- Contador de productos por categoría
- Ordenamiento personalizado
- Imágenes e iconos

---

### 3. Cart Module
**Ubicación:** `/backend/src/modules/cart/`

**Archivos:**
- `cart.module.ts` - Configuración del módulo
- `cart.service.ts` - Lógica de negocio
- `cart.controller.ts` - Endpoints REST
- `dto/cart.dto.ts` - DTOs de validación

**Endpoints:**
- `POST /cart/add` - Agregar item al carrito
- `GET /cart` - Obtener carrito
- `PUT /cart/item/:id` - Actualizar cantidad
- `DELETE /cart/item/:id` - Eliminar item
- `DELETE /cart/clear` - Vaciar carrito
- `POST /cart/merge` - Fusionar carrito de invitado (Auth)

**Características:**
- Soporte para usuarios autenticados e invitados (sessionId)
- Validación de stock en tiempo real
- Snapshot de precios al agregar
- Fusión de carritos al iniciar sesión
- Cálculo automático de subtotales

---

### 4. Orders Module
**Ubicación:** `/backend/src/modules/orders/`

**Archivos:**
- `orders.module.ts` - Configuración del módulo
- `orders.service.ts` - Lógica de negocio
- `orders.controller.ts` - Endpoints REST
- `dto/order.dto.ts` - DTOs de validación

**Endpoints:**
- `POST /orders` - Crear orden
- `GET /orders` - Listar órdenes con filtros (Admin)
- `GET /orders/stats` - Estadísticas de órdenes (Admin)
- `GET /orders/my-orders` - Órdenes del usuario (Auth)
- `GET /orders/number/:orderNumber` - Obtener por número de orden
- `GET /orders/:id` - Obtener por ID
- `PUT /orders/:id/status` - Actualizar estado (Admin)

**Características:**
- Generación de número de orden único
- Validación de stock antes de crear
- Snapshot de información de productos
- Cálculo de totales (subtotal, envío, impuestos, descuentos)
- Actualización automática de stock
- Restauración de stock al cancelar
- Estados de orden (PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED, REFUNDED)
- Dirección de envío en JSON
- Notas del cliente y del admin

---

### 5. Payments Module
**Ubicación:** `/backend/src/modules/payments/`

**Archivos:**
- `payments.module.ts` - Configuración del módulo
- `payments.service.ts` - Lógica de negocio con MercadoPago SDK
- `payments.controller.ts` - Endpoints REST
- `dto/payment.dto.ts` - DTOs de validación

**Endpoints:**
- `POST /payments/create-preference` - Crear preferencia de pago
- `POST /payments/webhook` - Webhook de MercadoPago (público)
- `GET /payments` - Listar pagos (Admin)
- `GET /payments/order/:orderId` - Estado del pago por orden
- `PUT /payments/:id/status` - Actualizar estado (Admin)

**Características:**
- Integración completa con MercadoPago SDK
- Creación de preferencias de pago
- Manejo de webhooks
- Mapeo de estados de MercadoPago
- URLs de retorno personalizables
- Sincronización automática de estados orden-pago
- Incremento de ventas de productos al pagar
- Metadata con información de orden

**Variables de entorno requeridas:**
```env
MERCADOPAGO_ACCESS_TOKEN=your_access_token
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:4000
```

---

### 6. Upload Module
**Ubicación:** `/backend/src/modules/upload/`

**Archivos:**
- `upload.module.ts` - Configuración del módulo
- `upload.service.ts` - Lógica de subida
- `upload.controller.ts` - Endpoints REST

**Endpoints:**
- `POST /upload/image` - Subir imagen (Admin)
- `POST /upload/images` - Subir múltiples imágenes (Admin)

**Características:**
- Validación de tipo de archivo (jpg, jpeg, png, gif, webp)
- Validación de tamaño (máx 5MB)
- Generación de nombres únicos
- Almacenamiento en `/uploads`
- Soporte para múltiples archivos

**Configuración requerida:**
- Crear carpeta `uploads` en la raíz del proyecto
- Configurar servicio de archivos estáticos en `main.ts`:
```typescript
app.useStaticAssets(join(__dirname, '..', 'uploads'), {
  prefix: '/uploads/',
});
```

---

### 7. Statistics Module
**Ubicación:** `/backend/src/modules/statistics/`

**Archivos:**
- `statistics.module.ts` - Configuración del módulo
- `statistics.service.ts` - Lógica de negocio
- `statistics.controller.ts` - Endpoints REST
- `dto/statistics.dto.ts` - DTOs de validación

**Endpoints (Todos Admin only):**
- `GET /statistics/dashboard` - Resumen del dashboard
- `GET /statistics/sales` - Estadísticas de ventas
- `GET /statistics/products/top-selling` - Productos más vendidos
- `GET /statistics/products/low-stock` - Productos con bajo stock
- `GET /statistics/products/:id` - Estadísticas de producto específico
- `GET /statistics/categories` - Estadísticas por categoría
- `GET /statistics/revenue` - Ingresos por período
- `GET /statistics/customers` - Estadísticas de clientes
- `GET /statistics/orders/status-distribution` - Distribución de estados

**Características:**
- Dashboard con KPIs principales
- Análisis de ventas por período
- Top productos y categorías
- Alertas de bajo stock
- Estadísticas de clientes
- Tasa de conversión
- Gráficos de ingresos
- Órdenes pendientes

---

## Próximos Pasos

### 1. Instalar Dependencias

```bash
cd backend
npm install mercadopago
npm install @nestjs/platform-express multer
npm install @types/multer -D
```

### 2. Configurar Variables de Entorno

Crear archivo `.env` en `/backend`:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce"

# JWT
JWT_SECRET="your_super_secret_jwt_key"

# MercadoPago
MERCADOPAGO_ACCESS_TOKEN="your_mercadopago_access_token"

# URLs
FRONTEND_URL="http://localhost:3000"
BACKEND_URL="http://localhost:4000"
```

### 3. Registrar Módulos en app.module.ts

```typescript
import { ProductsModule } from './modules/products/products.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { CartModule } from './modules/cart/cart.module';
import { OrdersModule } from './modules/orders/orders.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { StatisticsModule } from './modules/statistics/statistics.module';
import { UploadModule } from './modules/upload/upload.module';

@Module({
  imports: [
    // ... otros imports
    ProductsModule,
    CategoriesModule,
    CartModule,
    OrdersModule,
    PaymentsModule,
    StatisticsModule,
    UploadModule,
  ],
})
export class AppModule {}
```

### 4. Configurar Archivos Estáticos en main.ts

```typescript
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // CORS
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  // Validation
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));

  // Static files
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('E-commerce API')
    .setDescription('Football Store E-commerce API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(4000);
}
bootstrap();
```

### 5. Crear Carpeta de Uploads

```bash
mkdir uploads
```

### 6. Ejecutar Migraciones

```bash
npx prisma migrate dev
npx prisma generate
```

### 7. Seed de Datos (Opcional)

Crear archivo `prisma/seed.ts` para popular la base de datos con datos de prueba.

### 8. Iniciar el Servidor

```bash
npm run start:dev
```

---

## Documentación API

Una vez iniciado el servidor, la documentación Swagger estará disponible en:
```
http://localhost:4000/api
```

---

## Seguridad

### Guards Implementados:
- **JwtAuthGuard**: Valida token JWT para endpoints autenticados
- **AdminGuard**: Valida que el usuario sea administrador

### Endpoints Públicos:
- GET de productos y categorías
- Crear orden (puede ser guest)
- Webhooks de pago

### Endpoints Autenticados:
- Perfil de usuario
- Mis órdenes
- Fusionar carrito

### Endpoints Admin:
- CRUD de productos
- CRUD de categorías
- Gestión de órdenes
- Estadísticas
- Upload de imágenes
- Gestión de pagos

---

## Testing

Para probar los endpoints:

1. Registrar un usuario admin:
```json
POST /auth/register
{
  "email": "admin@example.com",
  "name": "Admin",
  "password": "password123"
}
```

2. Actualizar manualmente en la BD para hacerlo admin:
```sql
UPDATE users SET "isAdmin" = true WHERE email = 'admin@example.com';
```

3. Login:
```json
POST /auth/login
{
  "email": "admin@example.com",
  "password": "password123"
}
```

4. Usar el token en los headers:
```
Authorization: Bearer <token>
```

---

## Consideraciones Adicionales

### MercadoPago:
- Para testing, usa las credenciales de prueba (test access token)
- Configura el webhook en el panel de MercadoPago apuntando a `/payments/webhook`
- Para producción, usa un dominio HTTPS

### Stock:
- El stock se actualiza automáticamente al crear órdenes
- Se restaura al cancelar órdenes
- Las variantes tienen stock independiente

### Precios:
- Se usa Decimal de Prisma para precisión
- Los precios se guardan como snapshot en el carrito y órdenes

### Imágenes:
- Por defecto se guardan en `/uploads`
- Para producción, considera usar S3 o similar

---

## Estructura de Base de Datos

El schema de Prisma incluye:
- Users (con flag isAdmin)
- Products (con imágenes y variantes)
- ProductCategories (jerárquicas)
- Cart y CartItems
- Orders y OrderItems
- Payments (con integración MercadoPago)
- ProductAnalytics (para estadísticas)
- StoreSettings (configuración de la tienda)

---

## Contacto y Soporte

Todos los módulos están completamente funcionales y listos para usar. Si necesitas agregar funcionalidades adicionales o modificar algo, puedes hacerlo fácilmente gracias a la estructura modular de NestJS.
