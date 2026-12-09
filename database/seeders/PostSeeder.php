<?php

namespace Database\Seeders;

use App\Models\Post;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        Post::insert([
            [
                'title' => 'Empezá a usar la base',
                'slug' => 'empeza-a-usar-la-base',
                'author' => 'Equipo de la base',
                'description' => 'Qué incluye la base, cómo instalarla y cuáles son los primeros pasos para construir tu proyecto.',
                'tags' => "base\ninicio\ninstalacion",
                'image_id' => 5,
                'created_at' => now(),
                'updated_at' => now(),
                'content' => <<<'MD'
## Una base lista para empezar

Esta base combina Laravel 13, Inertia 3, React 19, TypeScript y Tailwind CSS 4. Incluye autenticación, un sitio de documentación, un blog de ejemplo y seeders para arrancar con datos.

### Primer paso

1. Instalá las dependencias con `composer install` y `npm install`.
2. Configurá la base de datos en `.env`.
3. Ejecutá `php artisan migrate --seed`.
4. Levantá el entorno con `composer dev`.

La guía completa está en [Instalación](/docs/instalacion).

### Qué podés tocar

- `resources/js/pages`: las páginas de Inertia.
- `app/Http/Controllers`: los controladores.
- `docs/*.md`: la documentación que ves en este sitio.
- `database/seeders`: los datos de ejemplo.

La idea es que puedas empezar por una página y crecer sin reordenar la arquitectura.
MD,
            ],
            [
                'title' => 'Entendé los ámbitos: guest, session y common',
                'slug' => 'entende-los-ambitos',
                'author' => 'Equipo de la base',
                'description' => 'La regla que ordena todo el proyecto: primero el ámbito de acceso, después la capa.',
                'tags' => "arquitectura\nambitos\nguest\nsession",
                'image_id' => 4,
                'created_at' => now(),
                'updated_at' => now(),
                'content' => <<<'MD'
## Tres ámbitos, una regla

La base se organiza por **ámbito de acceso** antes que por tipo de archivo:

- **`guest`**: todo lo público. La documentación, el blog y el login.
- **`session`**: todo lo que requiere una sesión. El panel de administración.
- **`common`**: lo que se comparte entre ambos.

### Dónde va cada cosa

| Pieza | Destino |
| --- | --- |
| Página pública | `pages/guest` |
| Página del panel | `pages/session` |
| Controlador público | `Controllers/Guest` |
| Controlador del panel | `Controllers/Session` |
| Primitivo compartido | `components/common` |

### La regla de promoción

Si una pieza de una página se usa en otra, se mueve a `components`, `layouts` o `hooks`. No se duplica.

La explicación completa está en [Arquitectura](/docs/arquitectura).
MD,
            ],
            [
                'title' => 'Formularios con Inertia y useForm',
                'slug' => 'formularios-con-inertia',
                'author' => 'Equipo de la base',
                'description' => 'Cómo validar en el servidor y manejar el estado del formulario en React.',
                'tags' => "inertia\nformularios\nvalidacion",
                'image_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
                'content' => <<<'MD'
## Validación en el servidor

La validación vive en un `FormRequest`:

```php
public function rules(): array
{
    return [
        'name' => ['required', 'string', 'max:120'],
        'email' => ['required', 'email'],
        'message' => ['required', 'string', 'max:5000'],
    ];
}
```

## Estado en React

La página usa `useForm`:

```tsx
const { data, setData, post, processing, errors } = useForm({
    name: '',
    email: '',
    message: '',
});

post(route('contact.store'), {
    preserveScroll: true,
});
```

Los errores llegan en `errors` y se muestran con el componente `InputError`.

La guía completa está en [Estado](/docs/estado).
MD,
            ],
            [
                'title' => 'Base de datos, migraciones y seeders',
                'slug' => 'base-de-datos-migraciones-y-seeders',
                'author' => 'Equipo de la base',
                'description' => 'El esquema, los modelos y los datos de ejemplo del proyecto.',
                'tags' => "base-de-datos\nmigraciones\nseeders",
                'image_id' => 3,
                'created_at' => now(),
                'updated_at' => now(),
                'content' => <<<'MD'
## El esquema

Las migraciones están en `database/migrations`. Los modelos, en `app/Models`.

```bash
php artisan migrate --seed
php artisan migrate:fresh --seed
```

## Datos de ejemplo

`DatabaseSeeder` llama a los seeders del proyecto. El blog usa `PostSeeder`; la configuración institucional, `InfoSeeder`; las imágenes, `ImageSeeder` y `StorageSeeder`.

## Modelos

El blog usa `Post`:

```php
$post = Post::with('image')->latest()->paginate(6);
```

La guía completa está en [Base de datos](/docs/base-de-datos).
MD,
            ],
            [
                'title' => 'Tests con PHPUnit e Inertia',
                'slug' => 'tests-con-phpunit',
                'author' => 'Equipo de la base',
                'description' => 'Cómo probar rutas, validación y respuestas de Inertia.',
                'tags' => "testing\nphpunit\ninertia",
                'image_id' => 7,
                'created_at' => now(),
                'updated_at' => now(),
                'content' => <<<'MD'
## Ejecutar los tests

```bash
composer test
```

Los tests usan SQLite en memoria, así que no necesitan MySQL.

## Probar una página de Inertia

```php
$this->get('/blog')
    ->assertOk()
    ->assertInertia(fn (Assert $page) => $page
        ->component('guest/blog/index')
        ->has('posts.data'));
```

La guía completa está en [Testing](/docs/testing).
MD,
            ],
            [
                'title' => 'Cómo se arma una página nueva',
                'slug' => 'como-se-arma-una-pagina-nueva',
                'author' => 'Equipo de la base',
                'description' => 'Ruta, controlador, página y, si hay formulario, un Request.',
                'tags' => "paginas\ninertia\ncontroladores",
                'image_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
                'content' => <<<'MD'
## Cuatro piezas

1. Una ruta en `routes/guest.php` o `routes/session.php`.
2. Un controlador en `Controllers/Guest` o `Controllers/Session`.
3. Una página en `pages/guest` o `pages/session`.
4. Un `Request` si la página tiene un formulario.

```php
Route::get('/acerca', AboutController::class)->name('about');
```

```php
return Inertia::render('guest/about', [
    'title' => 'Acerca de la base',
]);
```

La guía completa está en [Páginas](/docs/paginas).
MD,
            ],
        ]);
    }
}
