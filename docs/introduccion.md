---
title: Introducción
group: Empezar
order: 1
description: Qué es esta base, qué stack usa y cómo está organizada.
---

# Introducción

Esta base es un proyecto de ejemplo para la carrera de **Desarrollo de Software** del Instituto Superior Tecnológico Sucúa. Combina Laravel 12, Inertia 2, React 19, TypeScript y Tailwind CSS 4, con una estructura pensada para que puedas empezar a construir sin decisiones de arquitectura pendientes.

## Qué incluye

- Un sitio público de documentación (este mismo sitio), que lee los archivos `docs/*.md`.
- Un blog de ejemplo con contenido administrable.
- Un panel de administración propio, sin shadcn, con blog, imágenes, información, mensajes y usuarios.
- Una biblioteca de componentes UI reutilizables para construir nuevas pantallas.
- Seeders con contenido de ejemplo y una cuenta de acceso.

## Stack

| Capa           | Tecnología                          |
| -------------- | ----------------------------------- |
| Backend        | Laravel 12 · PHP 8.3                |
| Puente         | Inertia 2                           |
| Frontend       | React 19 · TypeScript               |
| Estilos        | Tailwind CSS 4                      |
| Build          | Vite 6 · Ziggy                      |
| Base de datos  | MySQL 8 (SQLite en tests)           |
| Tests          | PHPUnit 11                          |

## Ámbitos de acceso

| Ámbito    | Significado                          | Backend               | Frontend          |
| --------- | ------------------------------------ | --------------------- | ----------------- |
| `guest`   | Cualquiera puede entrar              | `Controllers/Guest`   | `pages/guest`     |
| `session` | Requiere sesión iniciada             | `Controllers/Session` | `pages/session`   |
| `common`  | Se comparte entre los dos ámbitos    | `Controllers/Common`  | `components/common` |

La regla es **primero el ámbito, después la capa**. Está explicada en [Arquitectura](/docs/arquitectura).

## Primeros pasos

1. [Instalá el proyecto](/docs/instalacion).
2. Leé [Arquitectura](/docs/arquitectura) para entender dónde va cada archivo.
3. Creá tu primera página con [Páginas](/docs/paginas).
4. Revisá el [Blog](/docs/blog) como ejemplo de contenido administrable.
5. Explorá el [Panel](/docs/panel) y su biblioteca de componentes.
