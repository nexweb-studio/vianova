# Auditoría de diseño — Vía Nova (demo v1)

Fecha: 14/12/2026. Alcance: el proyecto disponible en la sesión (demo v1). El sitio https://canchas-vianova.vercel.app/ no se pudo abrir y no hay repositorio del mismo conectado.

## Skills
| Skill | Estado | Uso |
|---|---|---|
| Frontend Design | Instalado | Dirección visual |
| UI UX Pro Max | No instalado; leída la versión pública | Reglas de SKILL.md y quick-reference.md. El buscador no se ejecutó (bloqueado por un control de seguridad) |
| Vercel React Best Practices | No instalado; leída la versión pública | Índice de reglas de SKILL.md |

## Estructura y tecnología
HTML único generado desde 3 archivos JS sin framework y un CSS embebido. Sin dependencias, sin tipos, sin lint, sin pruebas unitarias. Rutas por variable en memoria. Sin backend ni base de datos: localStorage.

## Diagnóstico visual
- Hero sin imagen: franjas verdes planas, sin iluminación ni profundidad.
- Secciones como tarjetas idénticas: se ve como plantilla.
- F5 y F8 no tienen presentación propia.
- Tipografía del sistema con respaldo "Arial Narrow": cambia según el equipo.
- Sin representación visual de las canchas. Sin ubicación. Footer mínimo.

## Diagnóstico UX
- Sin URL por pantalla: el botón atrás del navegador sale del sitio.
- Reserva sin indicador de progreso ni resumen fijo de precio y seña en móvil.
- Errores solo como aviso flotante, lejos del campo.
- Menú móvil con desplazamiento horizontal: "Faltan jugadores" y "Administración" quedan ocultos.
- Sin turnos fijos ni vista semanal. Confirmaciones con ventana nativa.

## Diagnóstico técnico
- Todo se vuelve a dibujar con innerHTML: se pierde el foco y lo escrito en formularios.
- Lógica de negocio mezclada con la vista.
- Sin usuarios ni permisos reales; roles simulados.
- Imágenes guardadas en localStorage (límite aproximado de 5 MB).

## Reutilizable
Modelo de datos, disponibilidad única (reservas, eventos, partidos), precios por reglas, posiciones, fixture, eliminatoria, los 16 módulos y la clave de datos guardados.

## Se reconstruye
Capa visual completa y navegación. Se porta a React + TypeScript.

## Plan
1. Lógica de negocio en TypeScript estricto, con pruebas.
2. Sistema visual: noche de cancha, cal y naranja; tipografía Anton y DM Sans incluidas en el archivo.
3. Portada, mapa esquemático de canchas, reserva por pasos, secciones, ubicación y footer.
4. Administración: centro de operaciones, grilla diaria y semanal, turnos fijos.
5. Verificación: tipos, lint, pruebas, build, navegador en 7 anchos.

## Límites
- Sin Next.js (no hay paquete ni red para instalarlo): no hay Server Components.
- No hay fotos oficiales ni plano: ilustraciones provisionales y mapa marcado como esquemático.
