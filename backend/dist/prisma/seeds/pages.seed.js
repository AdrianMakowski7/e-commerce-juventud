"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedPages() {
    console.log('🔧 Seeding pages...');
    const pages = [
        {
            pageId: 'page_help',
            type: client_1.ContentType.TEXT_BLOCK,
            title: 'Ayuda',
            content: `# Ayuda

Bienvenido a nuestra sección de ayuda. Aquí encontrarás información útil sobre cómo usar nuestra tienda online.

## ¿Cómo realizar un pedido?

1. Navega por nuestra tienda y agrega productos a tu carrito
2. Haz clic en el carrito para revisar tu pedido
3. Completa la información de envío
4. Selecciona tu método de pago
5. Confirma tu pedido

## Métodos de pago

Aceptamos los siguientes métodos de pago:
- Tarjetas de crédito y débito
- MercadoPago
- Transferencia bancaria

## Envíos

Realizamos envíos a todo el país. Los tiempos de entrega varían según tu ubicación:
- Montevideo: 24-48 horas
- Interior: 48-72 horas

## Contacto

Si necesitas ayuda adicional, contáctanos:
- Email: info@juventudlp.com.uy
- Teléfono: +598 2364 5678
- Horario: Lunes a Viernes de 9:00 a 18:00`,
            isActive: true,
            order: 0,
        },
        {
            pageId: 'page_faq',
            type: client_1.ContentType.TEXT_BLOCK,
            title: 'Preguntas Frecuentes',
            content: `# Preguntas Frecuentes

## ¿Cuánto tarda el envío?

Los envíos a Montevideo demoran entre 24-48 horas hábiles. Para el interior del país, el tiempo de entrega es de 48-72 horas hábiles.

## ¿Puedo cambiar o devolver un producto?

Sí, aceptamos cambios y devoluciones dentro de los 30 días posteriores a la compra, siempre que el producto esté en perfecto estado y con su empaque original.

## ¿Los productos son originales?

Sí, todos nuestros productos son 100% originales y oficiales del Club Atlético Juventud de Las Piedras.

## ¿Cómo puedo hacer el seguimiento de mi pedido?

Una vez que tu pedido sea despachado, recibirás un email con el número de seguimiento y un enlace para rastrear tu envío.

## ¿Tienen tienda física?

Sí, contamos con una tienda física en el estadio del club. Puedes visitarnos de lunes a viernes de 9:00 a 18:00.

## ¿Hacen envíos internacionales?

Actualmente solo realizamos envíos dentro de Uruguay. Si estás en el exterior, contáctanos para coordinar opciones especiales.`,
            isActive: true,
            order: 0,
        },
        {
            pageId: 'page_privacy',
            type: client_1.ContentType.TEXT_BLOCK,
            title: 'Política de Privacidad',
            content: `# Política de Privacidad

Última actualización: ${new Date().toLocaleDateString('es-UY')}

## 1. Información que recopilamos

Recopilamos información que nos proporcionas directamente, como:
- Nombre y apellido
- Dirección de email
- Dirección de envío
- Número de teléfono
- Información de pago

## 2. Uso de la información

Utilizamos la información recopilada para:
- Procesar tus pedidos
- Enviar confirmaciones y actualizaciones
- Mejorar nuestros servicios
- Comunicarnos contigo sobre promociones

## 3. Protección de datos

Implementamos medidas de seguridad para proteger tu información personal:
- Encriptación SSL
- Servidores seguros
- Acceso restringido a datos personales

## 4. Compartir información

No vendemos ni compartimos tu información personal con terceros, excepto:
- Proveedores de servicios de pago
- Empresas de envío
- Cuando sea requerido por ley

## 5. Cookies

Utilizamos cookies para mejorar tu experiencia de navegación. Puedes configurar tu navegador para rechazar cookies.

## 6. Tus derechos

Tienes derecho a:
- Acceder a tu información personal
- Corregir datos inexactos
- Solicitar la eliminación de tus datos
- Oponerte al procesamiento de tus datos

## 7. Contacto

Para consultas sobre privacidad, contáctanos en:
- Email: privacidad@juventudlp.com.uy
- Teléfono: +598 2364 5678`,
            isActive: true,
            order: 0,
        },
        {
            pageId: 'page_terms',
            type: client_1.ContentType.TEXT_BLOCK,
            title: 'Términos y Condiciones',
            content: `# Términos y Condiciones

Última actualización: ${new Date().toLocaleDateString('es-UY')}

## 1. Aceptación de términos

Al acceder y usar esta tienda online, aceptas estos términos y condiciones.

## 2. Productos y precios

- Los precios están expresados en pesos uruguayos (UYU)
- Los precios incluyen IVA
- Nos reservamos el derecho de modificar precios sin previo aviso
- Las imágenes son referenciales

## 3. Pedidos

- Todos los pedidos están sujetos a disponibilidad
- Nos reservamos el derecho de rechazar pedidos
- Confirmaremos tu pedido por email

## 4. Pago

- Los pagos deben realizarse al momento de la compra
- Aceptamos tarjetas de crédito, débito y MercadoPago
- Los datos de pago son procesados de forma segura

## 5. Envíos

- Los tiempos de envío son estimados
- No nos responsabilizamos por demoras del courier
- Los costos de envío se calculan según destino

## 6. Devoluciones y cambios

- Aceptamos devoluciones dentro de 30 días
- Los productos deben estar sin uso y con empaque original
- Los gastos de envío de devolución corren por cuenta del cliente

## 7. Garantía

- Todos los productos tienen garantía de fábrica
- La garantía no cubre mal uso o daños causados por el usuario

## 8. Propiedad intelectual

- Todo el contenido es propiedad del Club Atlético Juventud de Las Piedras
- Prohibida la reproducción sin autorización

## 9. Limitación de responsabilidad

No nos hacemos responsables por:
- Daños indirectos o consecuentes
- Pérdida de datos o ganancias
- Interrupciones del servicio

## 10. Modificaciones

Nos reservamos el derecho de modificar estos términos en cualquier momento.

## 11. Ley aplicable

Estos términos se rigen por las leyes de Uruguay.

## 12. Contacto

Para consultas sobre estos términos:
- Email: legal@juventudlp.com.uy
- Teléfono: +598 2364 5678`,
            isActive: true,
            order: 0,
        },
        {
            pageId: 'footer_content',
            type: client_1.ContentType.TEXT_BLOCK,
            title: 'Club Atlético Juventud de Las Piedras',
            subtitle: 'Tienda oficial del club. Productos oficiales y merchandising para los verdaderos hinchas del Juve.',
            content: JSON.stringify({
                brandName: 'Club Atlético Juventud de Las Piedras',
                description: 'Tienda oficial del club. Productos oficiales y merchandising para los verdaderos hinchas del Juve.',
                email: 'info@juventudlp.com.uy',
                phone: '+598 2364 5678',
                address: 'Las Piedras, Canelones, Uruguay',
                copyright: 'Social Sport. Todos los derechos reservados.',
                socialLinks: {
                    facebook: '#',
                    instagram: '#',
                    twitter: '#',
                    youtube: '#',
                },
            }),
            isActive: true,
            order: 0,
        },
    ];
    for (const page of pages) {
        await prisma.pageContent.upsert({
            where: { pageId: page.pageId },
            update: page,
            create: page,
        });
        console.log(`✅ Page ${page.pageId} created/updated`);
    }
    console.log(`✅ Seeded ${pages.length} pages`);
}
seedPages()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=pages.seed.js.map