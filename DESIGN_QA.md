# Control de calidad — Vía Nova (demo v2)

Fecha: 14/12/2026. Todo se probó en Chromium automatizado sobre el archivo generado.

## Cambios realizados
- Reescritura en React 19 + TypeScript estricto. La lógica de negocio quedó separada en `src/domain.ts`.
- Identidad nueva: noche de cancha, cal y naranja configurable; Anton y DM Sans incluidas en el archivo.
- Portada con ilustración original, accesos, Fútbol 5 / Fútbol 8, mapa esquemático con estados, galería, torneos, eventos, ubicación, footer e información legal.
- Reserva por pasos con calendario, precio y seña visibles, validación junto a cada campo y confirmación.
- Administración: indicadores, mapa de canchas, grilla diaria y semanal, turnos fijos, historial de clientes, caja por categoría.
- Nuevo: rutas con URL y botón atrás, turnos fijos, liberar una fecha, césped compartido entre varias canchas.
- Los datos guardados por la versión 1 se migran (probado con una prueba unitaria).

## Skills
| Skill | Estado | Qué se aplicó |
|---|---|---|
| Frontend Design | Instalado | Un solo elemento protagonista (canchas iluminadas), sin etiquetas decorativas sobre títulos, animación solo en portada y en respuesta a acciones |
| UI UX Pro Max | No instalado; reglas leídas de la versión pública | Foco visible y al cambiar de pantalla, objetivos táctiles, barra inferior de 5 ítems, errores junto al campo, confirmación de acciones destructivas, tablas como fichas en móvil, movimiento reducido |
| Vercel React Best Practices | No instalado; índice leído de la versión pública | Estado derivado en el render, `useSyncExternalStore`, inicialización diferida, acciones en manejadores de eventos, `Map`/`Set`, efectos solo para foco, título y diálogo |

El buscador de UI UX Pro Max no se ejecutó: un control automático de seguridad lo bloqueó.
No aplicables sin Next.js: Server Components, división de código, optimización de imágenes del framework.

## Pruebas realizadas
| Prueba | Resultado |
|---|---|
| `tsc` en modo estricto | Sin errores (ver límite de tipos abajo) |
| ESLint sobre el código sin tipos | Sin problemas |
| Pruebas unitarias de negocio | 10 de 10 |
| Build | 405 KB, un archivo |
| Flujos en navegador (`tests/e2e.mjs`) | 17 de 17 |
| Errores de consola | Ninguno |
| Desborde horizontal en 360, 390, 430, 768, 1024, 1440 y 1920 px (14 pantallas) | Ninguno |
| Controles menores al umbral a 360 px | Ninguno fuera del enlace de salto |

**Revisión visual de capturas:** portada (390 y 1440), panel (360 y 1440), torneo y grilla (360), horario de reserva (390) y galería (1440). En 430, 768, 1024 y 1920 solo hubo control automático de desborde, sin revisión visual.

**Contraste:** texto 17,8:1; texto secundario 9,0 a 10,1:1; botón principal 6,9:1; acento sobre panel 6,2:1; error 9,9:1.

**Rendimiento (local, CPU 4 veces más lenta, sin red):** primer pintado entre 0,4 y 0,6 s; 393 elementos. No es una medición de producción ni se corrió Lighthouse.

## Problemas encontrados y solucionados
- Galería con un hueco en la última fila.
- Desborde de 2 a 11 px en la portada en teléfonos.
- Reflectores cortados y, luego, superpuestos con el título.
- «1 turnos libres».
- Los formularios se vaciaban aunque el envío fallara.
- El foco no se movía al cambiar de pantalla.
- Enlaces del pie menores a 44 px.

## Sin probar
Safari, Firefox, teléfonos reales, lector de pantalla, carga de fotos reales y enlaces externos (Instagram, WhatsApp, Google Maps).

## Mejoras pendientes
1. Servidor, base de datos, usuarios y permisos reales. Hoy cada navegador tiene sus propios datos.
2. Pasarela de pago real.
3. Fotos, logo, plano, dirección, precios y horarios oficiales.
4. Instalar `@types/react` y borrar `src/types/react-shim.d.ts`: hoy no se verifican los atributos del DOM.
5. Migrar a Next.js si se quiere renderizado en servidor.
6. Cobro por semana en turnos fijos (hoy cuentan como una reserva).
7. Orden en tablas, aviso de cambios sin guardar, fidelización.

---

# Fase comercial (v3, 14/12/2026)

Las cifras de esta sección reemplazan a las anteriores.

**Cambios:** página para el propietario, tablero con pendientes y gráficos, barra de accesos del panel en móvil, módulos Identidad, Notificaciones y Estado del sistema, cobro por fecha en turnos fijos, calendario y WhatsApp al confirmar, fotos oficiales en la construcción, carpeta `publicar/`, esquema y diseño de producción.

**Skills:** igual que antes. Solo Frontend Design está instalado; de los otros dos se aplican las reglas leídas. No se ejecutó ningún script de ellos en esta fase.

**Pruebas:** tipos sin errores (con el límite ya indicado), ESLint sin problemas, 12 de 12 unitarias, 23 de 23 recorridos en navegador, sin errores de consola ni desborde en los siete anchos, esquema SQL con 11 comprobaciones correctas y 8 altas simultáneas del mismo turno: entró 1.

**Corregido en esta fase:** turnos fijos que no cobraban por fecha; grilla que ofrecía horarios ya pasados; mensaje contradictorio en el mapa; gráfico de ingresos sin historia.

**Revisión visual:** página del propietario y panel (1440), panel (390), portada (360). Sin probar: Safari, Firefox, teléfonos reales, lector de pantalla, fotos reales, publicación en un servidor.
