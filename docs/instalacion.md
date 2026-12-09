---
title: Instalación
group: Empezar
order: 2
description: Requisitos, instalación, base de datos y primer arranque.
---

# Instalación

## Requisitos

- PHP 8.3 con las extensiones habituales de Laravel.
- Composer 2.
- Node.js 24 y npm.
- MySQL 8 (o MariaDB compatible).

## Perfil de VS Code

Si usás VS Code, podés importar el perfil del autor con las extensiones y ajustes que acompañan esta base:

[Perfil de VS Code · snakepatch53](https://vscode.dev/profile/github/5fd5385802790a9da111fe7cdbabb234)

Incluye configuración para Laravel, PHP, React, TypeScript, Inertia, Tailwind CSS y formato de código. Es opcional: el proyecto funciona con cualquier editor.

## Pasos

```bash
git clone <tu-repositorio> mi-proyecto
cd mi-proyecto

composer install
npm install

cp .env.example .env
php artisan key:generate
```

Configurá la base de datos en `.env`:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=base_laravel_react_inertia
DB_USERNAME=root
DB_PASSWORD=
```

Creá la base en MySQL y ejecutá las migraciones con los datos de ejemplo:

```bash
php artisan migrate --seed
```

## Ejecutar

```bash
composer dev
```

Ese comando levanta el servidor de Laravel, la cola, Vite y Ziggy. Si preferís hacerlo por separado:

```bash
php artisan serve
npm run dev
```

El sitio queda en `http://localhost:8000`.

## Cuenta de acceso

El seeder crea una cuenta de administración:

| Correo           | Contraseña |
| ---------------- | ---------- |
| `admin@admin.com` | `admin`    |

El panel está en `http://localhost:8000/login`. No hay registro público: las cuentas se crean desde el panel o con seeders.

## Comandos útiles

```bash
npm run types        # TypeScript
npm run lint         # ESLint
npm run format       # Prettier
npm run build        # build de producción
composer test        # PHPUnit
php artisan test     # PHPUnit (alternativa)
```

## Problemas frecuentes

- **No carga la base:** revisá `DB_DATABASE` y que MySQL esté corriendo.
- **Cambios que no aparecen:** Vite debe estar activo (`npm run dev`) o haber corrido `npm run build`.
- **Rutas nuevas sin tipos:** regenerá Ziggy con `php artisan ziggy:generate --types`.
