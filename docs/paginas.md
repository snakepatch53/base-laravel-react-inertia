---
title: Páginas
group: Arquitectura
order: 4
description: Cómo crear una página pública o del panel con Inertia.
---

# Páginas

Una página de Inertia se compone de cuatro piezas: una ruta, un controlador, una página de React y, si hay formulario, un `Request`.

## Página pública

### 1. Ruta

En `routes/guest.php`:

```php
use App\Http\Controllers\Guest\AboutController;

Route::get('/acerca', AboutController::class)->name('about');
```

### 2. Controlador

```php
namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('guest/about', [
            'title' => 'Acerca de la base',
        ]);
    }
}
```

### 3. Página

`resources/js/pages/guest/about.tsx`:

```tsx
import SiteLayout from '@/layouts/guest/site-layout';

export default function About({ title }: { title: string }) {
    return (
        <SiteLayout title={title}>
            <section className="mx-auto max-w-3xl px-4 py-16">
                <h1 className="text-foreground dark:text-foreground-dark text-4xl font-bold">{title}</h1>
            </section>
        </SiteLayout>
    );
}
```

La página recibe los datos como props. No consulta la base de datos.

## Página del panel

En `routes/session.php`, dentro de `middleware(['auth', 'verified'])`:

```php
Route::get('/dashboard/ejemplo', [EjemploController::class, 'index'])->name('ejemplo.index');
```

El controlador va en `Controllers/Session` y la página en `pages/session`. Las páginas usan `DashboardLayout` y los componentes de `components/common/ui`:

```tsx
import { Button } from '@/components/common/ui/button';
import { FormActions, FormSection } from '@/components/common/ui/form-field';
import { InputText } from '@/components/common/ui/input-text';
import DashboardLayout from '@/layouts/session/dashboard-layout';

export default function Ejemplo() {
    return (
        <DashboardLayout
            title="Ejemplo"
            description="Una página del panel."
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Ejemplo', href: route('auth.home') },
            ]}
        >
            <form>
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

Para un CRUD completo, usá `useCrud` y seguí el patrón de [Panel](/docs/panel).

## Formularios

La validación va en un `Request`:

```php
namespace App\Http\Requests\Guest;

use Illuminate\Foundation\Http\FormRequest;

class ContactRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email'],
            'message' => ['required', 'string', 'max:5000'],
        ];
    }
}
```

En React, `useForm` de Inertia maneja el estado y los errores. Está explicado en [Estado](/docs/estado).

## Reglas

- No pongas lógica en las rutas.
- No consultes la base desde la página.
- Si la página crece, separá sus piezas en `features/<ámbito>/<ruta>`.
- Si una pieza se usa en otra página, movela a `components` o `layouts`.
