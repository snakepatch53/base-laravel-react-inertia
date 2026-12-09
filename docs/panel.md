---
title: Panel
group: Ejemplo
order: 11
description: El dashboard, su biblioteca de componentes y el patrón CRUD.
---

# Panel

El panel es el ejemplo de superficie **session** de la base. Se entra desde `/login` y vive bajo `/auth`. Está construido con componentes propios: no usa shadcn, Radix ni otra librería de UI.

## Secciones

| Ruta | Qué hace |
| --- | --- |
| `/auth` | Métricas, últimas publicaciones, últimos leads y accesos rápidos. |
| `/auth/posts` | CRUD del blog con portada, slug, tags y editor markdown. |
| `/auth/images` | Galería con carga múltiple, texto alternativo y visor. |
| `/auth/infos` | Información del sitio agrupada por identidad, contacto e integraciones. |
| `/auth/leads` | Bandeja de leads con detalle y eliminación. |
| `/auth/users` | CRUD de usuarios del panel. |
| `/auth/components` | Biblioteca visual de componentes. |
| `/settings/profile` | Perfil del usuario. |
| `/settings/password` | Contraseña. |
| `/settings/appearance` | Tema claro, oscuro o del sistema. |

## Estructura

```
resources/js/
├── layouts/session/
│   ├── dashboard-layout.tsx   shell: sidebar + header + contenido
│   └── settings-layout.tsx    ajustes con pestañas
├── components/session/
│   ├── dashboard/             sidebar, header, stat-card
│   ├── form/                  tags, image-picker, image-upload, markdown
│   └── gallery/               tarjetas, carga y modal de imágenes
└── components/common/ui/      primitivos reutilizables
```

## Biblioteca UI

Los primitivos viven en `resources/js/components/common/ui` y se pueden usar en cualquier página:

| Componente | Uso |
| --- | --- |
| `Button`, `IconButton` | Acciones con variantes, tamaños, iconos y estado de carga. |
| `InputText`, `InputTextarea`, `InputSearch` | Campos de texto con etiqueta, ayuda y error. |
| `InputSelect`, `InputCheckbox`, `InputSwitch` | Selección y opciones booleanas. |
| `InputNumber`, `InputTags`, `InputImage`, `InputImagePicker`, `InputFileArea`, `InputMarkdown` | Controles especializados del panel. |
| `FormField`, `FormSection`, `FormActions` | Estructura de formularios. |
| `Panel`, `SectionHeader`, `PageHeader` | Hojas y encabezados. |
| `DataTable`, `Pagination`, `TruncatedCell` | Tablas responsive y paginación. |
| `Badge`, `StatusBadge` | Estados y etiquetas. |
| `Alert`, `EmptyState`, `Spinner`, `Skeleton` | Feedback y estados vacíos. |
| `Modal`, `Dropdown`, `Tooltip` | Superposiciones y menús. |
| `Breadcrumbs`, `ThemeToggle`, `Avatar` | Navegación y cuenta. |

El `ThemeToggle` es un control segmentado: en el sidebar muestra icono y etiqueta (“Claro / Oscuro / Auto”); en el header queda solo con iconos. El activo usa fondo blanco translúcido y el icono verde.

La página `/auth/components` muestra todos los componentes con sus estados. Es la referencia viva del kit.

## Patrón CRUD

Las páginas de recursos usan `useCrud` y alternan entre tabla y formulario en la misma pantalla:

```tsx
import useCrud from '@/hooks/session/use-crud';

const { data, errors, processing, modeForm, editing, setField, setModeForm, setDeleteMode, handleNew, handleSubmit } =
    useCrud<PostT>('auth.posts');
```

- `handleNew()` abre el formulario vacío.
- `setModeForm(row)` abre el formulario con una fila.
- `setDeleteMode(row)` pide confirmación y elimina.
- `handleSubmit(event)` crea o actualiza según `data.id`.
- `register('title', 'Título')` devuelve las props listas para un `InputText`.

El controlador valida con un `FormRequest` y responde con `back()->with('success', ...)`. El hook muestra el mensaje con `react-toastify`.

## Estructura de una página

```tsx
import { Button } from '@/components/common/ui/button';
import { FormActions, FormSection } from '@/components/common/ui/form-field';
import { InputText } from '@/components/common/ui/input-text';
import DashboardLayout from '@/layouts/session/dashboard-layout';

export default function Example() {
    return (
        <DashboardLayout
            title="Ejemplo"
            description="Una página del panel."
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Ejemplo', href: route('auth.home') },
            ]}
            actions={<Button label="Guardar" type="submit" form="example-form" />}
        >
            <form id="example-form">
                <FormSection title="Datos" description="Campos del recurso.">
                    <InputText label="Nombre" />
                    <FormActions>
                        <Button label="Guardar" type="submit" />
                    </FormActions>
                </FormSection>
            </form>
        </DashboardLayout>
    );
}
```

## Lenguaje visual

El panel usa las utilidades `panel-*` de `resources/css/app.css`:

- `panel-canvas` — retícula técnica del fondo.
- `panel-sheet` — hoja blanca con borde de 1px y sombra dura.
- `panel-label` — etiqueta en mayúsculas con tracking.
- `panel-value` — números y datos en mono/tabular.
- `panel-grid-paper` — retícula interna para zonas de carga o vacías.

La identidad es la misma del sitio público: navy `#202986`, verde `#079833` y Inter. El panel cambia la escala y la densidad, no la marca.

El sidebar usa un navy más profundo (`#111a52`) y el favicon como marca, aclarado con CSS sobre fondos oscuros, con el nombre “IST Sucúa” como texto separado. El logo completo queda para el sitio público y la página de información.

## Reglas

- No agregues shadcn, Radix ni otra librería de componentes.
- Los primitivos compartidos van en `components/common/ui`.
- Lo específico del panel va en `components/session`.
- Las páginas no consultan la base: reciben props y usan `useForm`/`useCrud`.
- La validación vive en `app/Http/Requests/Session`.
- Los mensajes de éxito se devuelven con `back()->with('success', ...)`.
