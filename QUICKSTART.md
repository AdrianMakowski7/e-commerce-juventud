# 🚀 Guía de Inicio Rápido

## Instalación en 5 pasos

### 1. Instalar Dependencias

```bash
# Backend
cd backend
npm install

# Frontend (en otra terminal)
cd frontend
npm install
```

### 2. Configurar Base de Datos PostgreSQL

Asegúrate de tener PostgreSQL instalado y corriendo. Luego crea la base de datos:

```bash
createdb football_store
```

O usando psql:
```sql
CREATE DATABASE football_store;
```

### 3. Configurar Variables de Entorno

**Backend** (backend/.env):
```env
DATABASE_URL="postgresql://tu_usuario:tu_password@localhost:5432/football_store?schema=public"
JWT_SECRET="mi-super-secreto-jwt-cambiar-en-produccion"
JWT_EXPIRES_IN="7d"
MERCADOPAGO_PUBLIC_KEY="TEST-xxxxxxxx"
MERCADOPAGO_ACCESS_TOKEN="TEST-xxxxxxxx"
PORT=3001
FRONTEND_URL="http://localhost:3000"
```

**Frontend** (frontend/.env.local):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY=TEST-xxxxxxxx
```

> **Nota:** Para obtener las credenciales de MercadoPago:
> 1. Regístrate en https://www.mercadopago.com.ar/developers
> 2. Ve a "Tus integraciones"
> 3. Crea una aplicación
> 4. Copia las credenciales de prueba (TEST)

### 4. Inicializar Base de Datos

```bash
cd backend

# Generar cliente de Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma migrate dev --name init

# Poblar con datos de ejemplo
npm run prisma:seed
```

### 5. Iniciar Servidores

**Backend:**
```bash
cd backend
npm run start:dev
```

**Frontend** (en otra terminal):
```bash
cd frontend
npm run dev
```

## 🎉 ¡Listo!

- **Tienda:** http://localhost:3000/store
- **Admin Panel:** http://localhost:3000/admin
- **API Docs:** http://localhost:3001/api

### Credenciales de Prueba

**Admin:**
- Email: `admin@footballstore.com`
- Password: `admin123`

**Usuario:**
- Email: `user@example.com`
- Password: `admin123`

## ⚡ Comandos Útiles

### Backend

```bash
# Ver base de datos con Prisma Studio
npx prisma studio

# Regenerar migraciones
npx prisma migrate reset

# Ver logs en tiempo real
npm run start:dev

# Build para producción
npm run build
npm run start:prod
```

### Frontend

```bash
# Build para producción
npm run build

# Iniciar en producción
npm run start

# Lint
npm run lint
```

## 🔧 Troubleshooting

### Error: "Port 3001 is already in use"
```bash
# Encontrar el proceso usando el puerto
lsof -i :3001

# Matar el proceso
kill -9 <PID>
```

### Error: "Can't reach database server"
```bash
# Verificar que PostgreSQL esté corriendo
pg_isready

# Iniciar PostgreSQL (macOS con Homebrew)
brew services start postgresql@14

# Iniciar PostgreSQL (Ubuntu/Debian)
sudo service postgresql start
```

### Error: "Module not found"
```bash
# Limpiar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Error de Prisma Client
```bash
# Regenerar cliente de Prisma
npx prisma generate
```

## 📱 Funcionalidades para Probar

1. **Navegar la Tienda**
   - Ir a http://localhost:3000/store
   - Explorar productos
   - Filtrar por categorías
   - Ver detalles de producto

2. **Carrito de Compras**
   - Agregar productos al carrito
   - Modificar cantidades
   - Eliminar items

3. **Proceso de Compra**
   - Ir al checkout
   - Completar formulario
   - Simular pago con MercadoPago (usar tarjetas de prueba)

4. **Panel de Admin**
   - Login como admin
   - Ver dashboard con estadísticas
   - Gestionar productos
   - Ver y actualizar órdenes

## 🎨 Personalización

### Cambiar Colores

Edita `frontend/styles/theme.ts`:

```typescript
const theme = createTheme({
  palette: {
    primary: {
      main: '#000000', // Negro -> Tu color
    },
    secondary: {
      main: '#FFD700', // Dorado -> Tu color
    },
  },
});
```

### Agregar Logo

1. Coloca tu logo en `frontend/public/logo.png`
2. El navbar lo mostrará automáticamente

### Configurar Envío

En el admin panel:
- Ve a "Configuración"
- Establece costo de envío por defecto
- Establece mínimo para envío gratis

## 🧪 Tarjetas de Prueba MercadoPago

**Tarjeta aprobada:**
- Número: `5031 7557 3453 0604`
- CVV: 123
- Fecha: Cualquier fecha futura

**Tarjeta rechazada:**
- Número: `5031 4332 1540 6351`
- CVV: 123
- Fecha: Cualquier fecha futura

Más info: https://www.mercadopago.com.ar/developers/es/docs/test-cards

## 📚 Próximos Pasos

1. Configurar MercadoPago con credenciales de producción
2. Agregar más productos desde el admin
3. Personalizar diseño y colores
4. Configurar dominio custom
5. Deploy a producción (Vercel + Railway)

## 💡 Tips

- El seed crea 6 productos de ejemplo
- Las imágenes son placeholders - reemplázalas en el admin
- Los emails no se envían realmente (puedes agregar SendGrid/Mailgun)
- El stock se actualiza automáticamente con cada venta
- Los datos de prueba se pueden resetear con `npm run prisma:migrate reset`
