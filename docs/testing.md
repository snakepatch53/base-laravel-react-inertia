---
title: Testing
group: Calidad
order: 8
description: PHPUnit, base de datos de test e Inertia.
---

# Testing

La base usa **PHPUnit 11** con la configuración de `phpunit.xml`. Los tests corren contra SQLite en memoria, así que no necesitan MySQL.

## Ejecutar

```bash
composer test
# o
php artisan test
```

Un test puntual:

```bash
php artisan test --filter=test_login_screen_can_be_rendered
```

## Estructura

```
tests/
├── Feature/
│   ├── Guest/       rutas públicas, auth, blog
│   └── Session/     panel, perfil, contraseña
├── Unit/
└── TestCase.php
```

El test de una feature vive en la carpeta del ámbito que prueba.

## Ejemplo

```php
namespace Tests\Feature\Guest;

use App\Models\Post;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class BlogTest extends TestCase
{
    use RefreshDatabase;

    public function test_blog_lists_posts(): void
    {
        Post::factory()->count(3)->create();

        $this->get('/blog')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('guest/blog/index')
                ->has('posts.data', 3));
    }
}
```

## Qué testear

- Rutas protegidas que redirigen al login.
- Validación de formularios.
- Respuestas de Inertia (componente y props).
- Lógica pura en `app/Support` o `tests/Unit`.

## Reglas

- Usá `RefreshDatabase` en tests que tocan la base.
- No dependas de datos sembrados: creá lo que necesitás con factories.
- Para formularios, verificá `assertSessionHasErrors` y `assertRedirect`.
