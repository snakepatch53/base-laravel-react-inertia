---
title: Arquitectura
group: Arquitectura
order: 3
description: Ámbitos guest/session/common, capas del backend y del frontend.
---

# Arquitectura

La base se organiza con dos ejes:

1. **Ámbito de acceso:** `guest`, `session` o `common`.
2. **Capa técnica:** `pages`, `layouts`, `components`, `hooks`, `features`, `Controllers`, `Requests`, `Services`.

La regla es: **primero el ámbito de acceso, después la capa**. Se aplica igual en el backend y en el frontend.

## Ámbitos

- **`guest`** — todo lo que se puede ver sin iniciar sesión: el sitio de documentación y el blog.
- **`session`** — lo que requiere una sesión: el panel de administración.
- **`common`** — lo que se comparte entre ambos: primitivos visuales, utilidades y servicios compartidos.

## Backend

```
app/
├── Http/
│   ├── Controllers/
│   │   ├── Guest/          DocsController, BlogController, auth pública
│   │   ├── Session/        DashboardController, PostController, ImageController…
│   │   └── Common/         controladores compartidos
│   ├── Requests/           validación de formularios
│   └── Middleware/         infraestructura
├── Models/                 global: User, Post, Image, Info, Mail…
├── Services/
│   ├── Guest/              DocsService
│   ├── Session/            lógica del panel
│   └── Common/             lógica compartida
└── Support/                utilidades puras
```

Las rutas viven en `routes/guest.php`, `routes/session.php` y `routes/common.php`.

## Frontend

```
resources/js/
├── pages/guest/            home, docs, blog y acceso
├── pages/session/          panel: inicio, blog, imágenes, información…
├── layouts/guest/          site-layout, docs-layout, auth-layout
├── layouts/session/        dashboard-layout, settings-layout
├── components/guest/       header, footer, blog-card, markdown
├── components/common/ui/   primitivos del panel (Button, Input, Table…)
├── components/session/     shell, formularios y galería del panel
├── hooks/                  common y session
├── lib/                    utilidades puras
└── types/                  tipos compartidos
```

## Cómo decidir dónde va un archivo

1. ¿Es una ruta/página? → `pages/<ámbito>` + controlador `<ámbito>`.
2. ¿Es validación? → `Requests/<ámbito>`.
3. ¿Es lógica de negocio? → `Services/<ámbito>`.
4. ¿Es estructura de pantalla? → `layouts/<ámbito>`.
5. ¿Es un componente reutilizable? → `components/<ámbito>` o `components/common`.
6. ¿Solo lo usa una página? → `features/<ámbito>/<ruta>`.
7. ¿Es un modelo, migración o policy? → global.

## La documentación como ejemplo

El sitio de docs no duplica contenido: `Services/Guest/DocsService` lee `docs/*.md`, ordena por frontmatter y extrae los títulos para el índice lateral. El controlador solo pasa esos datos a Inertia.

El blog usa el modelo `Post` y demuestra el flujo de contenido administrable. El panel reutiliza ese modelo para listar, crear, editar y eliminar publicaciones, y suma imágenes, información del sitio, mensajes y usuarios. Los componentes visuales del panel están en `components/common/ui` y `components/session`; no hay librería externa de UI.

La guía del panel está en [Panel](/docs/panel).

## Reglas de oro

- Las páginas no consultan la base ni llaman `fetch`: reciben props.
- La validación va en `Requests`.
- La lógica de negocio va en `Services`.
- Los modelos son globales.
- Si algo se usa en los dos ámbitos, va a `common`.
- Dentro de cada ámbito, los archivos van planos hasta que el ámbito crezca.
