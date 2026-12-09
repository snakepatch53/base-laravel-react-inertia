---
version: 1
slug: "resources-js-pages-guest-docs-show-tsx"
primary_target: "resources/js/pages/guest/docs/show.tsx"
related_targets: ["resources/js/layouts/guest/docs-layout.tsx","resources/js/components/guest/ist/markdown.tsx","resources/js/components/guest/ist/docs-toc.tsx"]
---

# Guía de documentación

- **Scope:** `GET /docs/{slug}`, una guía leída desde `docs/{slug}.md`.
- **Modo:** Read.
- **Audiencia y trabajo:** alguien que está implementando algo y necesita el paso concreto, el código y la explicación.
- **Acción principal:** leer y copiar el código. Secundaria: pasar a la guía siguiente.
- **Prueba y contenido:** markdown con frontmatter, encabezados con id, tabla de contenidos y navegación anterior/siguiente.
- **Dirección elegida:** manual en tres columnas: navegación, prosa medida y TOC. En móvil, sidebar desplegable y una sola columna.
- **Momento memorable:** los bloques de código con botón “Copiar” y la prosa limpia con acentos de marca.
- **Límites:** no inventar pasos; todo el contenido sale de `docs/*.md`. Sin fechas ni datos caducos.
