---
title: Blog
group: Ejemplo
order: 10
description: El blog como ejemplo de contenido administrable.
---

# Blog

El blog es el ejemplo de contenido dinámico de la base. Usa el modelo `Post` y demuestra cómo un controlador entrega datos a Inertia y cómo se pueden administrar desde el panel.

## Rutas

| Ruta | Controlador | Página |
| --- | --- | --- |
| `/blog` | `Guest\BlogController@index` | `guest/blog/index` |
| `/blog/{slug}` | `Guest\BlogController@show` | `guest/blog/show` |

## Modelo

`App\Models\Post` tiene:

- `title`, `slug`, `author`
- `description` (extracto)
- `content` (markdown)
- `tags` (texto separado por saltos de línea)
- `image_id` (relación con `Image`)

La fecha de creación se usa para ordenar, pero no se muestra en el sitio público.

## Datos de ejemplo

`PostSeeder` crea las entradas iniciales:

```bash
php artisan db:seed --class=PostSeeder
```

Para crear una entrada nueva sin panel:

```php
Post::create([
    'title' => 'Mi primera entrada',
    'slug' => 'mi-primera-entrada',
    'author' => 'Equipo de la base',
    'description' => 'Un resumen de la entrada.',
    'content' => "## Contenido\n\nTexto en markdown.",
    'tags' => "ejemplo\nbase",
    'image_id' => 1,
]);
```

## Administración

El blog está pensado para administrarse desde el panel (`session`): listar, crear, editar y eliminar posts. Esa pantalla se reestructura en la etapa del dashboard, sin shadcn.

## Reglas

- El contenido del blog es markdown: no se escribe HTML a mano.
- Las portadas se guardan en la biblioteca de imágenes (`Image`) para centralizarlas.
- El sitio público no muestra fechas: el blog debe seguir vigente sin depender del calendario.
