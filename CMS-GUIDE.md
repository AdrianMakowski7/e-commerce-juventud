# Guía del Sistema CMS (Content Management System)

## 📋 ¿Qué es?

El sistema CMS te permite editar el contenido estático del sitio web (textos, imágenes, botones) desde el panel de administración, similar a WordPress, **sin necesidad de tocar código**.

## 🚀 Cómo Usar

### 1. Acceder al Panel CMS

1. Inicia sesión como administrador en `/auth/login`
   - Email: `admin@footballstore.com`
   - Password: `admin123`

2. Ve al panel de admin: `/admin`

3. En el menú lateral, haz clic en **"Contenido (CMS)"**

### 2. Gestionar Contenido

#### Ver Contenidos Existentes
- La tabla muestra todos los contenidos con su `Page ID`, tipo, título y estado
- El contenido inicial incluye el banner del home (`home_hero`)

#### Crear Nuevo Contenido
1. Haz clic en **"Nuevo Contenido"**
2. Completa el formulario:
   - **Page ID**: Identificador único (ej: `home_about`, `home_features`)
   - **Tipo**: Tipo de contenido (HERO, SECTION, etc.)
   - **Título**: Título principal
   - **Subtítulo**: Texto descriptivo
   - **Contenido**: Texto largo (opcional)
   - **URL de Imagen**: Ruta a la imagen
   - **Texto Alternativo**: Descripción de la imagen
   - **Botones**: Texto y links de botones principales/secundarios
   - **Orden**: Orden de aparición
   - **Estado**: Activo/Inactivo

3. Haz clic en **"Crear"**

#### Editar Contenido
1. Haz clic en el icono de **lápiz (✏️)** en la fila del contenido
2. Modifica los campos que desees
3. Haz clic en **"Actualizar"**

#### Eliminar Contenido
1. Haz clic en el icono de **basura (🗑️)**
2. Confirma la eliminación

## 📝 Tipos de Contenido

- **HERO**: Banner principal con imagen grande
- **SECTION**: Sección general de la página
- **TEXT_BLOCK**: Bloque de texto
- **IMAGE_BLOCK**: Bloque de imagen
- **CTA**: Call to Action (llamada a la acción)
- **FEATURE**: Característica o beneficio

## 💡 Ejemplos de Page IDs

### Home Page
- `home_hero` - Banner principal (ya creado)
- `home_about` - Sección "Acerca de"
- `home_features` - Características destacadas
- `home_cta` - Llamada a la acción

### Otras Páginas
- `about_hero` - Banner de página "Nosotros"
- `contact_info` - Información de contacto
- `footer_social` - Redes sociales del footer

## 🔧 Cómo Usar el Contenido en las Páginas

### Ejemplo: Usar contenido dinámico en el Home

```typescript
'use client';

import { useEffect, useState } from 'react';
import { useContentStore } from '@/store/contentStore';

export default function HomePage() {
  const { fetchContents, getContentByPageId } = useContentStore();
  const [heroContent, setHeroContent] = useState(null);

  useEffect(() => {
    // Cargar contenidos
    fetchContents();
  }, []);

  useEffect(() => {
    // Obtener contenido del hero
    const content = getContentByPageId('home_hero');
    setHeroContent(content);
  }, []);

  if (!heroContent) return <div>Cargando...</div>;

  return (
    <Box>
      {/* Banner Hero Dinámico */}
      <Box
        sx={{
          backgroundImage: `url(${heroContent.image})`,
          height: '500px',
        }}
      >
        <Typography variant="h1">{heroContent.title}</Typography>
        <Typography variant="h5">{heroContent.subtitle}</Typography>

        {heroContent.buttonText && (
          <Button href={heroContent.buttonLink}>
            {heroContent.buttonText}
          </Button>
        )}

        {heroContent.secondaryButtonText && (
          <Button href={heroContent.secondaryButtonLink}>
            {heroContent.secondaryButtonText}
          </Button>
        )}
      </Box>
    </Box>
  );
}
```

### Ejemplo: Cargar múltiples contenidos

```typescript
import { contentActions } from '@/lib/actions/contentActions';

// Cargar varios contenidos a la vez
const contents = await contentActions.getMultiple([
  'home_hero',
  'home_about',
  'home_features'
]);
```

## 🎨 Mejoras Futuras Sugeridas

1. **Editor WYSIWYG**: Agregar un editor de texto enriquecido (TinyMCE, Quill)
2. **Gestor de Medios**: Sistema para subir y gestionar imágenes
3. **Vista Previa**: Ver cómo se verá el contenido antes de guardarlo
4. **Versiones**: Historial de cambios del contenido
5. **Plantillas**: Plantillas predefinidas para tipos de contenido
6. **Multi-idioma**: Soporte para múltiples idiomas

## 🔒 Seguridad

- Solo los usuarios administradores pueden crear/editar/eliminar contenido
- Las rutas de API están protegidas con guards de autenticación
- Los contenidos se validan antes de guardarse en la base de datos

## 📚 Estructura de Base de Datos

```prisma
model PageContent {
  id                    String      @id @default(uuid())
  pageId                String      @unique
  type                  ContentType @default(SECTION)
  title                 String?
  subtitle              String?
  content               String?
  image                 String?
  imageAlt              String?
  buttonText            String?
  buttonLink            String?
  secondaryButtonText   String?
  secondaryButtonLink   String?
  metadata              Json?
  isActive              Boolean     @default(true)
  order                 Int         @default(0)
  createdAt             DateTime    @default(now())
  updatedAt             DateTime    @updatedAt
}
```

## 🐛 Solución de Problemas

### El contenido no se muestra
1. Verifica que el contenido esté **Activo**
2. Verifica que el `pageId` coincida con el que estás buscando
3. Revisa la consola del navegador para errores

### No puedo editar contenido
1. Verifica que estés logueado como administrador
2. Revisa que el backend esté corriendo (`npm run start:dev`)
3. Verifica la conexión a la base de datos

### Las imágenes no se ven
1. Asegúrate de que la ruta de la imagen sea correcta
2. Para imágenes locales, usa rutas relativas (ej: `/images/banner.jpeg`)
3. Para imágenes externas, usa URLs completas (ej: `https://ejemplo.com/imagen.jpg`)

## 📞 Soporte

Para cualquier duda o problema, contacta al equipo de desarrollo.
