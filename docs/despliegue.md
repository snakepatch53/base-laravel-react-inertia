---
title: Despliegue
group: Calidad
order: 9
description: GitHub Actions, FTP a hosting compartido y migración remota de la base.
---

# Despliegue

Esta base está pensada para un **hosting compartido**. No necesita SSH ni un servidor propio: GitHub Actions compila el proyecto y lo sube por FTP, y la base de datos se migra de forma remota con `php artisan migrate:prod` usando las credenciales `PROD_DB_*`.

## Cómo funciona

| Etapa | Dónde se ejecuta | Qué pasa |
| --- | --- | --- |
| Build y subida | GitHub Actions | Instala dependencias, compila los assets y sube el proyecto por FTP. |
| Archivos | `public_html` del hosting | El `.htaccess` de la raíz redirige las solicitudes a `public/`. |
| Base de datos | MySQL del hosting | Se migra desde tu entorno local con `migrate:prod`. |
| `storage/` | Hosting | No se versiona y se conserva entre despliegues. |

## 1. Configurar GitHub

En el repositorio, andá a **Settings → Secrets and variables → Actions** y creá estos secretos:

| Secreto | Contenido |
| --- | --- |
| `FTP_HOST` | Host FTP del hosting. |
| `FTP_USER` | Usuario FTP. |
| `FTP_PASS` | Contraseña FTP. |
| `DB_NAME` | Nombre de la base de datos de producción. |
| `DB_USER` | Usuario de la base de datos. |
| `DB_PASS` | Contraseña de la base de datos. |

Después ajustá `.github/workflows/deploy.yml`:

```yaml
on:
  push:
    branches:
      - main # la rama que elijas para desplegar

env:
  APP_DOMAIN: 'mi-dominio.com'
  SERVER_DIR: '/domains/mi-dominio.com/public_html'
```

- `branches` define qué rama dispara el deploy. Elegila cuando el proyecto esté listo para publicarse.
- `APP_DOMAIN` y `SERVER_DIR` deben apuntar al dominio y al directorio reales del hosting.
- El workflow trae valores de ejemplo: reemplazalos antes del primer despliegue.

## 2. Variables de entorno

El workflow crea el `.env` del servidor a partir de `.env.example` y le agrega `APP_URL` y las credenciales `DB_*` de los secretos.

Antes del primer deploy, verificá que el entorno generado quede así:

```dotenv
APP_ENV=production
APP_DEBUG=false
APP_URL=https://mi-dominio.com
```

La `APP_KEY` se genera durante el workflow con `php artisan key:generate`.

Para migrar la base desde tu máquina, agregá las credenciales de producción en tu `.env` local (nunca las subas al repositorio):

```dotenv
PROD_DB_HOST=tu-host-mysql-remoto
PROD_DB_PORT=3306
PROD_DB_DATABASE=base_laravel_react_inertia
PROD_DB_USERNAME=tu_usuario
PROD_DB_PASSWORD=tu_contraseña
```

## 3. Migración remota

### Habilitar el acceso remoto

En el panel del hosting (cPanel o equivalente):

1. Abrí **Remote MySQL**.
2. Agregá la IP desde la que vas a ejecutar las migraciones. Si tu IP cambia, actualizala.
3. Verificá que la base y el usuario de `PROD_DB_*` tengan permisos sobre esa base.

### Ejecutar las migraciones

La primera puesta en marcha:

```bash
php artisan migrate:prod --fresh
```

Las migraciones posteriores:

```bash
php artisan migrate:prod
```

`migrate:prod` toma las credenciales `PROD_DB_*` y ejecuta las migraciones con seeders contra la base remota.

> **Importante:** `--fresh` borra todas las tablas y vuelve a crearlas. Usalo solo en la primera instalación o cuando puedas perder el contenido. Además, el comando corre los seeders en cada ejecución: los seeders de posts e imágenes insertan datos nuevos, así que no lo repitas sobre una base que ya tiene contenido sin revisar antes qué se va a sembrar.

## 4. Desplegar

Con la rama y los secretos configurados, hacé push a la rama de deploy. GitHub Actions se encarga de:

1. Copiar `.env.example` a `.env` y agregar la configuración del servidor.
2. Instalar las dependencias de Composer y Node.
3. Generar la `APP_KEY` y compilar los assets con `npm run build`.
4. Subir el proyecto por FTP a `SERVER_DIR`.

El `.htaccess` de la raíz se encarga de redirigir todo a `public/`, así que no hace falta configurar un document root distinto.

## 5. Archivos e imágenes

Los archivos de ejemplo viven en `database/seeders/assets`. Al ejecutar los seeders, `StorageSeeder` los copia a `storage/app/public`.

- `storage/` está en `.gitignore`, así que el repositorio no versiona los archivos subidos.
- En el hosting, esa carpeta es persistente: el deploy por FTP no la borra (salvo que actives `dangerous-clean-slate`).
- Las imágenes se sirven desde `/storage/...`, por lo que el hosting debe exponer `storage/app/public` en esa ruta. Si no lo hace, creá el enlace o la carpeta equivalente una sola vez desde el panel del hosting.

## 6. Colas y tareas programadas

El sitio público no necesita un worker de colas. Si más adelante usás colas o tareas programadas en el hosting compartido, configurá un cron que ejecute:

```bash
php artisan schedule:run
```

## Checklist

- Rama de deploy elegida en `deploy.yml`.
- `APP_DOMAIN` y `SERVER_DIR` con el dominio y directorio reales.
- Secretos de FTP y base de datos cargados en GitHub.
- `APP_ENV=production`, `APP_DEBUG=false` y `APP_URL` correcta.
- MySQL remoto habilitado y la IP local autorizada.
- `php artisan migrate:prod --fresh` ejecutado la primera vez.
- Assets compilados y subidos por GitHub Actions.
- `storage/` persistente y accesible desde `/storage/...`.
- HTTPS activo en el dominio.
