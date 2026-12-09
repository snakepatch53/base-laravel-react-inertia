---
title: Base de datos
group: Arquitectura
order: 7
description: Migraciones, modelos, seeders y factories.
---

# Base de datos

La base usa **MySQL** en desarrollo y **SQLite en memoria** para los tests. El esquema vive en `database/migrations`, los datos de ejemplo en `database/seeders` y los modelos en `app/Models`.

## Comandos

```bash
php artisan migrate              # aplica migraciones pendientes
php artisan migrate:fresh --seed # recrea el esquema y siembra datos
php artisan db:seed --class=PostSeeder
```

## Migraciones

```php
Schema::create('posts', function (Blueprint $table) {
    $table->id();
    $table->string('title');
    $table->string('slug')->unique();
    $table->text('author');
    $table->text('content')->nullable();
    $table->text('description')->nullable();
    $table->text('tags')->nullable();
    $table->foreignId('image_id')->constrained('images');
    $table->timestamps();
});
```

## Modelos

Los modelos son globales (no se dividen por ámbito). Por ejemplo, el blog usa `App\Models\Post`:

```php
class Post extends Model
{
    protected $fillable = ['title', 'slug', 'author', 'content', 'tags', 'image_id'];

    public function image()
    {
        return $this->belongsTo(Image::class);
    }
}
```

## Seeders

`DatabaseSeeder` llama a los seeders que arman el contenido de ejemplo:

```php
$this->call([
    UserSeeder::class,
    InfoSeeder::class,
    ImageSeeder::class,
    PostSeeder::class,
    // ...
]);
```

- `UserSeeder` crea la cuenta `admin@admin.com` / `admin`.
- `PostSeeder` crea las entradas del blog.
- `ImageSeeder` registra las imágenes; `StorageSeeder` copia los archivos a `storage/app/public`.
- `InfoSeeder` guarda la configuración institucional (nombre, contacto, logo).

## Factories

Las factories viven en `database/factories` y se usan en los tests:

```php
$post = Post::factory()->create();
```

## Reglas

- No consultes la base desde una página de React: usá el controlador.
- Las migraciones no se editan después de aplicarlas en producción; creá una nueva.
- Los seeders deben poder correrse varias veces sin romper el entorno.
- Los archivos subidos se guardan en `storage/app/public`; el enlace público se crea con `php artisan storage:link`.
