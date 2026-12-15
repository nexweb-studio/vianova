# Vía Nova — demostración comercial

- Ver: abrí `dist/via-nova-demo.html`. Publicar: `PUBLICAR_DEMO.md`.
- Informes: `INFORME_FUNCIONALIDADES.md`, `INFORME_SIMULADO.md`, `DESIGN_QA.md`.
- Para la reunión: `DATOS_A_PEDIR.md`.
- Producción: `produccion/`.

Desarrollo (Node 22):

    npm install
    npm install -D @types/react @types/react-dom   # y borrar src/types/react-shim.d.ts
    npm run typecheck && npm test && npm run lint && npm run build && npm run e2e

`legacy/` guarda la versión 1. Fuentes Anton y DM Sans bajo licencia OFL (ver `fonts/`).
