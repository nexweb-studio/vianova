# Funcionalidades terminadas en la demo

«Terminada» significa que funciona y se probó **en un solo navegador**, con datos de ejemplo. No es lo mismo que lista para producción.

## Cliente
- Reserva de F5 y F8 por pasos: cancha, fecha, horario, datos, seña y confirmación. Total y seña visibles antes de confirmar.
- No ofrece horarios ocupados ni pasados.
- Confirmación con código, archivo para el calendario y botón de WhatsApp con el mensaje escrito (requiere número).
- Botón de WhatsApp visible en el sitio.
- Torneos: tabla, fixture, resultados, goleadores, inscripción de equipos.
- Solicitud de eventos, publicación de «faltan jugadores», ubicación y enlace a Google Maps.

## Propietario y personal
- «Hoy en el complejo»: pendientes, turnos, ocupación, canchas libres, ingresos y saldos, ingresos de 7 días.
- Grilla diaria y semanal, turnos fijos con cobro por fecha, liberar una fecha, reserva de mostrador.
- Estados por turno: sin seña, señada, pagada, cancelada.
- Clientes con historial, caja por categoría, reportes y exportación CSV.
- Canchas, precios, promociones, servicios, torneos, equipos, resultados y eventos.
- Identidad: logo, fotos del complejo y de cada cancha, color, textos, seña y dirección del mapa.
- Respaldo y restauración en archivo. Página «Para el propietario».

## Preparación para producción
- Puntos de conexión separados en `src/servicios.ts` (almacenamiento y cobro). Los avisos se preparan en `prepararAvisos`.
- Esquema de base de datos probado en PostgreSQL 16 (`produccion/`). Todavía no está conectado.
- Diseño de autenticación, Mercado Pago y notificaciones (`produccion/ARQUITECTURA.md`).
