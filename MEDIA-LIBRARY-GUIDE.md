# Guía de la Biblioteca de Medios (Media Library)

## 📋 ¿Qué es?

La Biblioteca de Medios es un gestor de archivos que te permite:
- Subir imágenes al servidor
- Ver todas las imágenes disponibles
- Seleccionar imágenes para usar en el contenido
- Eliminar imágenes que ya no necesites

## 🚀 Cómo Usar

### 1. Activar Modo Edición

1. Inicia sesión como administrador
2. Ve a la página principal (`/`)
3. Verás un botón flotante azul en la esquina inferior derecha
4. Haz clic en el botón para activar el **Modo Edición**

### 2. Editar una Imagen

1. Con el modo edición activo, pasa el mouse sobre cualquier imagen
2. Verás un borde azul punteado y un botón de editar (lápiz) aparecerá
3. Haz clic en el botón de **lápiz (✏️)**
4. Se abrirá un diálogo con dos opciones:
   - **Campo de texto**: Puedes escribir manualmente la URL de la imagen
   - **Botón "Biblioteca"**: Abre la biblioteca de medios

### 3. Usar la Biblioteca de Medios

#### Opción A: Seleccionar una Imagen Existente

1. Haz clic en el botón **"Biblioteca"**
2. En la pestaña **"Biblioteca"**, verás todas las imágenes subidas
3. Usa el campo de búsqueda para filtrar por nombre
4. Haz clic en la imagen que desees usar
5. Se marcará con un ✓ azul
6. Haz clic en **"Seleccionar"**
7. La URL se rellenará automáticamente en el campo
8. Haz clic en **"Guardar"** para aplicar los cambios

#### Opción B: Subir una Nueva Imagen

1. Haz clic en el botón **"Biblioteca"**
2. Ve a la pestaña **"Subir Nueva"**
3. Haz clic en **"Seleccionar Imagen"**
4. Elige una imagen de tu computadora
5. La imagen se subirá automáticamente
6. Una vez subida, se seleccionará automáticamente
7. Haz clic en **"Seleccionar"** para usarla
8. Haz clic en **"Guardar"** para aplicar los cambios

### 4. Eliminar una Imagen

1. Abre la biblioteca de medios
2. En la pestaña **"Biblioteca"**, encuentra la imagen que deseas eliminar
3. Haz clic en el botón rojo de **basura (🗑️)** en la esquina superior izquierda de la imagen
4. Confirma la eliminación
5. La imagen se eliminará del servidor y de la biblioteca

## 📝 Especificaciones Técnicas

### Imágenes Permitidas
- **Formatos**: JPG, JPEG, PNG, GIF, WebP
- **Tamaño máximo**: 5MB por archivo
- **Tipo**: Solo archivos de imagen

### Almacenamiento
- Las imágenes se guardan en: `backend/public/uploads/`
- Se acceden a través de: `http://localhost:3001/uploads/nombre-archivo.jpg`
- La base de datos guarda la metadata de cada imagen

### Información Guardada
Para cada imagen se guarda:
- Nombre original del archivo
- URL pública
- Tipo MIME (image/jpeg, image/png, etc.)
- Tamaño en bytes
- Dimensiones (ancho y alto)
- Usuario que la subió
- Fecha de creación

## 🎨 Flujo Completo de Trabajo

### Ejemplo: Cambiar el Banner Principal

1. **Preparar la imagen**
   - Asegúrate de que tu imagen tenga buena resolución (recomendado: 1920x500px)
   - Optimiza el tamaño si es muy grande (máx 5MB)

2. **Activar modo edición**
   - Inicia sesión como admin
   - Ve a la página principal
   - Activa el modo edición con el botón flotante

3. **Subir la imagen**
   - Pasa el mouse sobre el banner actual
   - Haz clic en el botón de editar
   - Clic en "Biblioteca"
   - Ve a "Subir Nueva"
   - Selecciona tu imagen
   - Espera a que se suba

4. **Aplicar la imagen**
   - La imagen se seleccionará automáticamente
   - Clic en "Seleccionar"
   - Clic en "Guardar"
   - ¡El banner se actualizará inmediatamente!

## 🔒 Seguridad

- Solo los **administradores** pueden acceder a la biblioteca de medios
- Solo los **administradores** pueden subir imágenes
- Solo los **administradores** pueden eliminar imágenes
- El modo edición solo es visible para administradores
- Las rutas de API están protegidas con autenticación JWT

## 🐛 Solución de Problemas

### No puedo ver el botón de edición
1. Verifica que estés logueado como administrador
2. Asegúrate de haber activado el modo edición (botón flotante)
3. Pasa el mouse sobre el elemento para que aparezca el botón

### La imagen no se sube
1. Verifica que el archivo sea menor a 5MB
2. Asegúrate de que sea una imagen (JPG, PNG, GIF, WebP)
3. Revisa que el backend esté corriendo en el puerto 3001
4. Verifica que tengas permisos de escritura en `backend/public/uploads/`

### La imagen no se muestra
1. Verifica que la URL sea correcta
2. Asegúrate de que el servidor esté sirviendo archivos estáticos
3. Revisa que la imagen exista en `backend/public/uploads/`
4. Prueba accediendo directamente a: `http://localhost:3001/uploads/nombre-archivo.jpg`

### Error al eliminar imagen
1. La imagen podría estar en uso en algún contenido
2. Verifica que tengas permisos para eliminar archivos
3. Revisa los logs del backend para más detalles

## 📚 Estructura de Archivos

```
backend/
├── src/
│   └── modules/
│       └── media/
│           ├── dto/
│           │   └── media.dto.ts          # Validaciones
│           ├── media.controller.ts       # Endpoints API
│           ├── media.service.ts          # Lógica de negocio
│           └── media.module.ts           # Módulo NestJS
├── public/
│   └── uploads/                          # Imágenes subidas
└── prisma/
    └── schema.prisma                     # Modelo MediaFile

frontend/
├── components/
│   ├── MediaLibrary.tsx                  # Biblioteca de medios
│   └── EditableContent.tsx               # Editor con selector
├── interfaces/
│   └── media.ts                          # TypeScript interfaces
└── lib/
    └── actions/
        └── mediaActions.ts               # API calls
```

## 🎯 Mejoras Futuras Sugeridas

1. **Edición de imágenes**: Recortar, redimensionar, ajustar
2. **Organización**: Carpetas para organizar imágenes
3. **Etiquetas**: Tags para categorizar imágenes
4. **Búsqueda avanzada**: Por fecha, tamaño, dimensiones
5. **CDN**: Integrar con Cloudinary o AWS S3
6. **Optimización**: Generar thumbnails automáticamente
7. **Bulk upload**: Subir múltiples imágenes a la vez
8. **Drag & drop**: Arrastrar y soltar para subir

## 📞 Soporte

Para cualquier duda o problema, contacta al equipo de desarrollo.
