<p align="center">
  <img src="public/statics/logo.webp" alt="Instituto Superior Tecnológico Sucúa" width="180">
</p>

# Base Laravel + React + Inertia · IST Sucúa

Base de ejemplo para la carrera de **Desarrollo de Software** del Instituto Superior Tecnológico Sucúa. Incluye un sitio público de documentación, un blog, un formulario de contacto y un panel de administración construido con componentes propios.

La documentación del proyecto vive en [`docs/`](docs/) y el sitio la lee directamente desde los archivos Markdown.

## Stack

- Laravel 13 · PHP 8.3
- Inertia 3
- React 19 · TypeScript
- Tailwind CSS 4
- MySQL 8
- Vite 6
- PHPUnit 12
- pnpm

## Requisitos

- PHP 8.3 con las extensiones habituales de Laravel.
- Composer 2.
- Node.js 24.
- pnpm 12.
- MySQL 8 o MariaDB compatible.

> El proyecto usa **pnpm**. `npm` y `yarn` están bloqueados por el hook `preinstall`.

## Instalación

```bash
git clone <tu-repositorio> base-laravel-react-inertia
cd base-laravel-react-inertia

composer install
corepack enable
pnpm install

cp .env.example .env
php artisan key:generate
```

Configurá la base de datos en `.env`, creá la base en MySQL y ejecutá:

```bash
php artisan migrate --seed
```

## Arranque

```bash
composer dev
```

Ese comando abre la consola de desarrollo de Laravel con el servidor, la cola, los logs, Vite y Ziggy. El sitio queda en:

```text
http://localhost:8000
```

Si preferís levantar los procesos por separado:

```bash
php artisan serve
pnpm dev
```

## Acceso al panel

| Correo | Contraseña |
| --- | --- |
| `admin@admin.com` | `admin` |

El login está en `/login`. No hay registro público.

## Rutas principales

| Ruta | Descripción |
| --- | --- |
| `/` | Portada de la documentación |
| `/docs` | Índice de guías |
| `/docs/{slug}` | Guía individual |
| `/blog` | Listado del blog |
| `/blog/{slug}` | Entrada del blog |
| `/contacto` | Formulario de contacto |
| `/login` | Acceso al panel |
| `/auth` | Dashboard |

## Panel

El panel incluye:

- Resumen del contenido.
- CRUD del blog.
- Galería de imágenes.
- Información del sitio.
- Leads recibidos desde el contacto.
- Usuarios.
- Ajustes de perfil, contraseña y apariencia.
- Biblioteca visual de componentes en `/auth/components`.

## Estructura

```text
app/
├── Http/Controllers/{Guest,Session,Common}
├── Http/Requests/{Guest,Session}
├── Models/
├── Services/{Guest,Session,Common}
└── Enums/

resources/js/
├── pages/{guest,session}
├── layouts/{guest,session}
├── components/{common,session,guest}
├── hooks/
├── lib/
└── types/

docs/                 Documentación fuente del sitio
database/migrations/  Esquema (10_ a 70_)
database/seeders/     Datos de ejemplo
scripts/              Utilidades de desarrollo
```

La regla de arquitectura es **primero el ámbito (`guest`/`session`/`common`), después la capa**.

## Comandos útiles

```bash
pnpm types        # TypeScript
pnpm lint         # ESLint
pnpm format       # Prettier
pnpm build        # build de producción
composer test     # PHPUnit
php artisan test  # PHPUnit (alternativa)
```

## Documentación

- [`docs/introduccion.md`](docs/introduccion.md)
- [`docs/instalacion.md`](docs/instalacion.md)
- [`docs/arquitectura.md`](docs/arquitectura.md)
- [`docs/panel.md`](docs/panel.md)
- [`docs/despliegue.md`](docs/despliegue.md)

También podés leerlas desde el sitio en `/docs`.

## Archivos

- `public/statics/`: logo y favicon.
- `storage/app/public/`: imágenes subidas y archivos de ejemplo.
- `public/storage`: enlace simbólico hacia `storage/app/public`.

## Despliegue

El despliegue está pensado para hosting compartido con GitHub Actions, FTP y migración remota de la base. Ver [`docs/despliegue.md`](docs/despliegue.md).
