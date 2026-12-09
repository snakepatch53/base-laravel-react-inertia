#!/usr/bin/env node

/**
 * Bloquea la instalación si no se usa pnpm.
 *
 * Se ejecuta en el hook `preinstall`. Evita que se genere un `package-lock.json`
 * o un `yarn.lock` paralelo, que es la causa más común de tener versiones
 * distintas a las del proyecto.
 */

const userAgent = process.env.npm_config_user_agent ?? '';
const packageManager = userAgent.split(' ')[0]?.split('/')[0] ?? 'desconocido';

if (packageManager === 'pnpm') {
    process.exit(0);
}

const instructions = `
Este proyecto usa pnpm, no npm ni yarn.

  corepack enable
  pnpm install

Si no tenés corepack, instalá pnpm con:

  npm install -g pnpm@12.18.0

Guía completa: docs/instalacion.md
`;

console.error(instructions);
process.exit(1);
