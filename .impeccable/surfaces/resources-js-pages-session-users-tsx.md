---
version: 1
slug: "resources-js-pages-session-users-tsx"
primary_target: "resources/js/pages/session/users.tsx"
related_targets: ["resources/js/components/common/ui/table.tsx","resources/js/components/common/ui/select.tsx","resources/js/hooks/session/use-list-filters.ts"]
---

# Usuarios del panel

- **Scope:** `GET /auth/users`, CRUD de cuentas.
- **Modo:** Operate.
- **Audiencia y trabajo:** administradores que dan o quitan acceso al panel.
- **Acción principal:** crear o editar un usuario. Secundaria: filtrar por tipo o buscar.
- **Prueba y contenido:** nombre, correo, tipo, fecha de alta; búsqueda y filtro por tipo; formulario con contraseña y confirmación.
- **Dirección elegida:** tabla técnica con avatar de iniciales y formulario en sección.
- **Momento memorable:** el estado vacío y el filtro rápido en el encabezado.
- **Límites:** no permitir que un usuario se elimine a sí mismo; no mostrar contraseñas.
