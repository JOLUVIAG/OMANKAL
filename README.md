# OMANKAL — prototipo de tienda

Sitio estático preparado para GitHub Pages. Incluye portada, catálogo conceptual, carrito con persistencia local, aviso de mayoría de edad y preparación de pedido por WhatsApp.

## Antes de publicar
1. En `script.js`, asigna `WHATSAPP_NUMBER` con el número comercial en formato internacional, solo dígitos.
2. Confirma precios, capacidad de botella, disponibilidad, costos y zonas de entrega.
3. Revisa textos legales, aviso de privacidad y requisitos aplicables a la comercialización de bebidas alcohólicas.
4. Sustituye o complementa la fotografía de referencia con fotografías individuales y de alta resolución de cada botella.

## Publicar en GitHub Pages
1. Crea un repositorio llamado `omankal`.
2. Sube todos los archivos y carpetas de este proyecto.
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
5. GitHub mostrará la URL pública cuando termine la publicación.

## Funcionalidad y límites
El carrito se guarda en el navegador del visitante. El pedido se prepara para enviarse por WhatsApp; esta versión no procesa pagos, no descuenta inventario ni almacena pedidos en una base de datos. Para pagos y administración real se necesitará integrar servicios externos/backend.

La verificación de edad de esta versión es una barrera de acceso básica, no una verificación legal de identidad o edad.
