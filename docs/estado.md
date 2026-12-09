---
title: Estado
group: Arquitectura
order: 6
description: Props de Inertia, useForm, flash, Zustand y estado local.
---

# Estado

## Datos del servidor: props de Inertia

El controlador envía los datos a la página:

```php
return Inertia::render('guest/blog/index', [
    'posts' => Post::latest()->paginate(6),
]);
```

La página los recibe tipados:

```tsx
import type { BlogPost, Paginated } from '@/types';

export default function BlogIndex({ posts }: { posts: Paginated<BlogPost> }) {
    return posts.data.map((post) => <BlogCard key={post.id} post={post} />);
}
```

No hay `useEffect` para cargar datos: Inertia ya los entregó.

## Formularios: `useForm`

```tsx
import { useForm } from '@inertiajs/react';

const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    message: '',
});

const submit = (event: React.FormEvent) => {
    event.preventDefault();
    post(route('contact.store'), {
        preserveScroll: true,
        onSuccess: () => reset(),
    });
};
```

Los errores de validación llegan en `errors` y se pasan al campo con `error={errors.campo}`.

## Mensajes flash

`HandleInertiaRequests` comparte `flash.success` y `flash.error`. Después de un `redirect()->with('success', ...)`, la página puede mostrar el mensaje:

```tsx
const { flash } = usePage<SharedData>().props;
{flash?.success && <div>{flash.success}</div>}
```

## Estado de UI: Zustand

El tema y la apariencia global usan Zustand (`useAppearance`). Suscribite con selectores:

```tsx
const { isDark, updateAppearance } = useAppearance();
```

## Estado local

Para lo que solo vive en una pantalla, usá `useState`. Si la lógica crece, creá un hook local en `features/<ámbito>/<ruta>/`.

## Reglas

- Datos del servidor: props, no `fetch` en la página.
- Datos persistentes del dominio: base de datos, no Zustand.
- El estado global de UI va en `stores`/hooks compartidos.
- No dupliques datos de la base en un store.
