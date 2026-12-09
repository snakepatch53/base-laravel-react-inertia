---
title: Estilos
group: Arquitectura
order: 5
description: Tokens, Tailwind, Inter, modo oscuro y utilidades.
---

# Estilos

Toda la interfaz usa **Tailwind CSS 4** con tokens semánticos definidos en `resources/css/app.css`.

## Tokens

| Token | Uso |
| --- | --- |
| `brand` | Navy institucional (`#202986`) |
| `brand-accent` | Verde de marca (`#079833`) |
| `brand-secondary` | Lima para acentos sobre oscuro (`#4ade80`) |
| `background` | Fondo de página |
| `background-alt` | Sección alterna |
| `background-dark` | Fondo en modo oscuro |
| `foreground` | Texto principal |
| `foreground-muted` | Texto secundario |
| `border-soft` | Bordes sutiles |
| `accent` | Acento/acción |

Se usan como clases: `bg-background`, `text-foreground`, `bg-brand`, `text-brand-accent`, `border-border-soft`.

## Modo oscuro

No se usan variables `.dark`: los tokens son valores fijos y cada componente agrega la variante `dark:`:

```tsx
<div className="bg-background dark:bg-background-dark border-border-soft dark:border-border-dark">
    <h2 className="text-foreground dark:text-foreground-dark">Título</h2>
    <p className="text-foreground-muted dark:text-foreground-muted-dark">Texto secundario</p>
</div>
```

## Tipografía

La fuente principal es **Inter** (`font-primary`). El componente `Markdown` aplica la escala de lectura a los documentos y al blog.

## Clases condicionales

Usá `cn` de `@/lib/utils`:

```tsx
import { cn } from '@/lib/utils';

<div className={cn('rounded-2xl px-4 py-2', active && 'bg-brand text-white')} />
```

`cn` combina `clsx` y `tailwind-merge`, así la última clase conflictiva gana.

## Reglas

- No uses `StyleSheet`, colores hexadecimales sueltos ni gradientes de texto.
- Para texto pequeño sobre fondo claro, usá `text-brand-accent-deep` (verde profundo) para asegurar contraste.
- No agregues nuevos tokens sin actualizar `DESIGN.md` y la documentación.
- El panel de administración se está migrando: el nuevo panel no debe usar shadcn.
