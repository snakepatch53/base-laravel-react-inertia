---
version: 1
slug: "resources-js-pages-session-images-tsx"
primary_target: "resources/js/pages/session/images.tsx"
related_targets: ["resources/js/components/session/gallery/images.tsx","resources/js/components/session/gallery/modal-images.tsx","resources/js/components/guest/image-viewer.tsx"]
---

# Galería del panel

- **Scope:** `GET /auth/images`, biblioteca de imágenes.
- **Modo:** Operate.
- **Audiencia y trabajo:** administradores que suben portadas y textos alternativos para el blog y la información del sitio.
- **Acción principal:** subir imágenes. Secundaria: editar el alt o eliminar.
- **Prueba y contenido:** grilla de imágenes reales, búsqueda, carga múltiple, edición inline, confirmación de borrado y visor.
- **Dirección elegida:** contact sheet de papel: tarjetas blancas, imágenes 4:3 y acciones discretas.
- **Momento memorable:** el modal de selección con check verde y la vista completa.
- **Límites:** no borrar imágenes en uso; no mostrar archivos inventados.
