# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Estudiantes de desarrollo y docentes de la carrera de Desarrollo de Software del IST Sucúa que reciben esta base Laravel + React + Inertia como punto de partida. Llegan con conocimientos básicos de PHP, JavaScript o React y necesitan entender cómo está organizada antes de modificarla. También la consulta cualquier persona que quiera ver un ejemplo funcional de documentación y blog sobre Inertia.

## Product Purpose

Sitio público de documentación de la base Laravel + React + Inertia del IST Sucúa. Explica instalación, arquitectura, páginas, estilos, estado, base de datos, testing y despliegue, y muestra un blog como ejemplo de contenido administrable. La documentación vive en `docs/*.md` y el sitio la lee directamente: no hay contenido duplicado entre la guía y la web.

## Positioning

La documentación **es** el producto: la misma carpeta `docs/*.md` que se lee en el editor es la que renderiza el sitio. Una base didáctica y perdurable que enseña su propia arquitectura por ámbitos (`guest`/`session`/`common`) mientras demuestra un blog real con el modelo `Post`.

## Operating Context

- El visitante navega Inicio, Documentación y Blog.
- La portada resume el stack y enlaza a las guías; el índice `/docs` agrupa las guías por sección.
- Cada guía tiene sidebar con todas las páginas, tabla de contenidos y navegación anterior/siguiente.
- El blog lista y muestra entradas; las fechas se usan para ordenar pero no se muestran.
- El contenido es evergreen: sin años, fechas de eventos ni datos que caduquen.
- El panel de administración queda fuera de esta etapa; el CRUD del blog se hará después.

## Capabilities and Constraints

- La fuente de verdad de la documentación es `docs/*.md` con frontmatter (`title`, `group`, `order`, `description`).
- El backend lee, ordena y extrae la tabla de contenidos con `DocsService`.
- El blog usa el modelo `Post` y demuestra el flujo de contenido administrable.
- No se toca el dashboard ni el panel antiguo con shadcn.
- El sitio debe ser responsive y accesible (WCAG AA).

## Brand Commitments

- Nombre: Instituto Superior Tecnológico Sucúa (IST Sucúa).
- Logo oficial y paleta institucional: navy `#202986`, verde `#079833`, verde profundo `#067a29` para texto pequeño sobre claro.
- Tipografía: Inter.
- Tono: didáctico, directo y cercano; sin hype ni estética de marketing agresivo.

## Evidence on Hand

- Logo real en `public/statics/logo.webp`, `logo-white.webp` y `favicon.webp`.
- Ilustraciones generadas en `database/seeders/assets/img/images/ist-*.jpg`, reutilizadas como portadas del blog.
- Contenido de la base verificable en el propio repositorio: `docs/`, `app/`, `resources/js/`, `database/`.
- No hay fotos reales del campus ni de estudiantes; no se deben simular como reales.

## Product Principles

1. **Fuente única:** si está en `docs/*.md`, el sitio lo muestra; no se duplica.
2. **Durabilidad:** el contenido debe seguir vigente sin depender del calendario.
3. **Claridad:** cada guía responde una pregunta concreta y muestra el código real.
4. **Identidad:** el verde/navy, el logo y la hoja son el sistema, no decoración intercambiable.
5. **Ejemplo didáctico:** el sitio y el blog demuestran la arquitectura que la documentación explica.

## Accessibility & Inclusion

- WCAG AA: contraste de texto, foco visible, navegación por teclado y enlaces con texto descriptivo.
- Los bloques de código tienen botón de copiar y se pueden leer sin zoom.
- Respetar `prefers-reduced-motion`.
- Mobile-first: el sidebar se convierte en un desplegable en pantallas pequeñas.
