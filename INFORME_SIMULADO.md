# Qué está simulado y qué falta

| Función | Hoy | Para que sea real |
|---|---|---|
| Pago de la seña | Se aprueba siempre, sin dinero (espera de 0,7 s) | Mercado Pago en un servidor, con la cuenta del complejo |
| Reservas | Se guardan en el navegador de quien reserva. **El complejo no las recibe** | Base de datos y API |
| Control de superposición | Correcto dentro de un navegador | Restricción en la base de datos (ya probada, sin conectar) |
| Avisos | Se crean y quedan «sin enviar» | Proveedor de mensajes y aprobación de plantillas |
| WhatsApp | Abre la aplicación; envía una persona | Ya sirve así con el número oficial. Automático: API de WhatsApp Business |
| Usuarios y roles | Menú «Ver como». Cualquiera entra al panel | Inicio de sesión y permisos verificados en el servidor |
| Retención del horario mientras se paga | No existe | Incluida en el esquema (15 minutos, configurable) |
| Respaldo | Manual | Copias automáticas del proveedor |
| Fotos | Ilustraciones provisionales | Fotos oficiales autorizadas |
| Canchas, precios, horarios, clientes, torneos, ingresos | Ficticios | Datos del complejo |
| Mapa de canchas | Esquemático | Plano o fotos aéreas |
| Fidelización | No está | Definir reglas con el complejo |

**No usar para tomar reservas ni cobrar a clientes en este estado.**
