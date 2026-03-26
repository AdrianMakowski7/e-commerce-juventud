# Quick Start Guide - E-commerce Backend

## Resumen

Se han creado exitosamente **7 módulos completos** para el backend del e-commerce:

1. **Products** - Gestión completa de productos con variantes e imágenes
2. **Categories** - Categorías jerárquicas con subcategorías
3. **Cart** - Carrito de compras para usuarios autenticados e invitados
4. **Orders** - Sistema completo de órdenes con gestión de estados
5. **Payments** - Integración con MercadoPago (preferencias y webhooks)
6. **Upload** - Subida de imágenes con validación
7. **Statistics** - Dashboard y estadísticas para administradores

---

## Instalación Rápida

### 1. Instalar dependencias
```bash
cd backend
npm install mercadopago @nestjs/platform-express multer
npm install -D @types/multer
```

### 2. Configurar .env
```env
DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce"
JWT_SECRET="your_secret_key"
MERCADOPAGO_ACCESS_TOKEN="your_mercadopago_token"
FRONTEND_URL="http://localhost:3000"
BACKEND_URL="http://localhost:4000"
```

### 3. Actualizar app.module.ts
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
    // ... otros imports existentes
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

### 4. Configurar main.ts (archivos estáticos)
```typescript
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // ... configuración existente ...

  // Agregar esto para servir archivos estáticos
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  await app.listen(4000);
}
```

### 5. Crear carpeta uploads
```bash
mkdir uploads
```

### 6. Ejecutar migraciones
```bash
npx prisma generate
npx prisma migrate dev
```

### 7. Iniciar servidor
```bash
npm run start:dev
```

---

## Estructura de Archivos Creados

```
backend/src/modules/
├── products/
│   ├── products.module.ts
│   ├── products.service.ts
│   ├── products.controller.ts
│   └── dto/
│       └── product.dto.ts
├── categories/
│   ├── categories.module.ts
│   ├── categories.service.ts
│   ├── categories.controller.ts
│   └── dto/
│       └── category.dto.ts
├── cart/
│   ├── cart.module.ts
│   ├── cart.service.ts
│   ├── cart.controller.ts
│   └── dto/
│       └── cart.dto.ts
├── orders/
│   ├── orders.module.ts
│   ├── orders.service.ts
│   ├── orders.controller.ts
│   └── dto/
│       └── order.dto.ts
├── payments/
│   ├── payments.module.ts
│   ├── payments.service.ts
│   ├── payments.controller.ts
│   └── dto/
│       └── payment.dto.ts
├── statistics/
│   ├── statistics.module.ts
│   ├── statistics.service.ts
│   ├── statistics.controller.ts
│   └── dto/
│       └── statistics.dto.ts
└── upload/
    ├── upload.module.ts
    ├── upload.service.ts
    └── upload.controller.ts
```

---

## Endpoints Principales

### Productos (Públicos)
- `GET /products` - Listar con filtros
- `GET /products/featured` - Destacados
- `GET /products/:id` - Por ID

### Carrito
- `POST /cart/add` - Agregar item
- `GET /cart` - Ver carrito
- `PUT /cart/item/:id` - Actualizar cantidad

### Órdenes
- `POST /orders` - Crear orden
- `GET /orders/my-orders` - Mis órdenes (Auth)

### Pagos
- `POST /payments/create-preference` - Crear pago MercadoPago
- `POST /payments/webhook` - Webhook MercadoPago

### Admin (requiere JwtAuthGuard + AdminGuard)
- `POST /products` - Crear producto
- `POST /categories` - Crear categoría
- `GET /statistics/dashboard` - Dashboard
- `POST /upload/image` - Subir imagen

---

## Documentación API

Swagger disponible en: **http://localhost:4000/api**

---

## Crear Usuario Admin

1. Registrar usuario:
```bash
POST /auth/register
{
  "email": "admin@store.com",
  "name": "Admin",
  "password": "admin123"
}
```

2. Hacer admin en BD:
```sql
UPDATE users SET "isAdmin" = true WHERE email = 'admin@store.com';
```

3. Login y usar el token en headers:
```
Authorization: Bearer <tu_token>
```

---

## Características Principales

### Productos
- CRUD completo
- Variantes (tallas, colores)
- Múltiples imágenes
- Control de stock
- Búsqueda y filtros

### Categorías
- Jerárquicas (padre/hijo)
- Contador de productos
- Validación de ciclos

### Carrito
- Usuarios autenticados e invitados
- Validación de stock
- Fusión al login

### Órdenes
- Número único de orden
- Snapshot de productos
- Gestión de estados
- Restauración de stock

### Pagos
- Integración MercadoPago
- Webhooks automáticos
- Sincronización orden-pago

### Estadísticas
- Dashboard completo
- Ventas por período
- Productos más vendidos
- Alertas de stock bajo

---

## Notas Importantes

1. **MercadoPago**: Usa credentials de test para desarrollo
2. **Stock**: Se actualiza automáticamente al crear/cancelar órdenes
3. **Imágenes**: Se guardan en `/uploads` (considera S3 para producción)
4. **Seguridad**: Todos los endpoints admin requieren autenticación + AdminGuard

---

## Próximos Pasos Opcionales

1. Crear seed de datos de prueba
2. Configurar Redis para caché
3. Implementar rate limiting
4. Agregar tests unitarios
5. Configurar CI/CD
6. Deploy a producción

---

## Soporte

Todos los módulos están completamente funcionales y listos para usar. Revisa `BACKEND_MODULES_CREATED.md` para documentación detallada de cada módulo.
