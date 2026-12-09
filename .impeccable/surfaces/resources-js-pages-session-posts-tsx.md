---
version: 1
slug: "resources-js-pages-session-posts-tsx"
primary_target: "resources/js/pages/session/posts.tsx"
related_targets: ["resources/js/components/session/form/image-picker.tsx","resources/js/components/session/form/markdown-editor.tsx","resources/js/components/common/ui/table.tsx"]
---

# Blog del panel

- **Scope:** `GET /auth/posts`, CRUD de publicaciones.
- **Modo:** Operate.
- **Audiencia y trabajo:** administradores que crean o corrigen entradas del blog sin tocar la base.
- **Acción principal:** crear o editar una publicación. Secundaria: verla en el sitio.
- **Prueba y contenido:** tabla con portada, título, autor, tags y fecha; formulario con slug automático, descripción, etiquetas, portada de la galería y editor markdown.
- **Dirección elegida:** listado en hoja técnica y formulario en secciones; acciones en el encabezado y al pie.
- **Momento memorable:** el editor markdown integrado con la galería de portadas.
- **Límites:** sin fechas visibles en el sitio público; no se inventa contenido.
