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
| `brand-accent-deep` | Verde profundo para texto pequeño (`#067a29`) |
| `brand-secondary` | Lima para acentos sobre oscuro (`#4ade80`) |
| `background` | Fondo de página |
| `background-alt` | Sección alterna |
| `background-dark` | Fondo en modo oscuro |
| `sidebar` | Fondo del sidebar del panel (`#111a52`) |
| `sidebar-dark` | Sidebar en modo oscuro (`#151c2c`) |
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

## Panel

El panel tiene su propio lenguaje, más técnico y operativo, pero usa los mismos tokens. Las utilidades están en `resources/css/app.css`:

| Utilidad | Uso |
| --- | --- |
| `panel-canvas` | Fondo con retícula técnica. |
| `panel-sheet` | Hoja blanca con borde de 1px y sombra dura. |
| `panel-label` | Etiqueta en mayúsculas con tracking. |
| `panel-value` | Números y datos en mono/tabular. |
| `panel-grid-paper` | Retícula interna para zonas de carga o vacías. |

El sidebar es navy, el acento es verde y las esquinas son de 2px. Los componentes compartidos viven en `components/common/ui`; los específicos del panel, en `components/session`.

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
- El panel usa componentes propios: no agregues shadcn, Radix ni otra librería de UI.
