# Cómo publicar la demo

La carpeta `publicar/` ya está lista: `index.html` y `_headers` (pide a los buscadores que no la indexen).

## Netlify Drop (recomendado, sin instalar nada)
1. Entrá a https://app.netlify.com/drop
2. Arrastrá la carpeta `publicar/`.
3. Abrí la dirección `netlify.app` que te da.
4. Sin sesión iniciada, el sitio queda protegido con una contraseña temporal. Creá la cuenta o iniciá sesión para conservarlo.
5. Revisá la visibilidad del proyecto: puede quedar privado o público según tu cuenta.

Guía oficial: https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/
Antes de usarlo comercialmente, revisá las condiciones del plan.

## Sobre Vercel
El plan gratuito (Hobby) es solo para uso personal o no comercial (https://vercel.com/legal/terms, sección 4). Para esta presentación comercial usá un plan pago u otro servicio. No pises el sitio actual de reservas del complejo.

## Para que se vean el logo y las fotos
Lo subido desde el panel queda solo en ese dispositivo. Para publicarlas:
1. Copiá las imágenes en `fotos-oficiales/` con los nombres indicados en su LEEME.
2. Ejecutá `npm run build`.
3. Volvé a publicar `publicar/`.

## Antes de mandar el enlace
- [ ] Abrilo en tu teléfono y hacé una reserva de prueba.
- [ ] Entrá a «Para el propietario» y recorré los cinco puntos.
- [ ] Si ya habías usado la demo, en Administración, Configuración, tocá «Reiniciar demo».
- [ ] Mandalo solo al propietario y aclarale que es una propuesta: lleva el nombre de su negocio.
- [ ] Pedile que no cargue datos reales de clientes.

Cada persona que abre el enlace ve su propia copia de los datos: lo que reserve el propietario en su teléfono no aparece en tu computadora.
