---
version: 1
slug: "resources-js-pages-session-profile-tsx"
primary_target: "resources/js/pages/session/profile.tsx"
related_targets: ["resources/js/pages/session/password.tsx","resources/js/pages/session/appearance.tsx","resources/js/layouts/session/settings-layout.tsx"]
---

# Ajustes del panel

- **Scope:** `GET /settings/{profile,password,appearance}`.
- **Modo:** Operate.
- **Audiencia y trabajo:** administradores que cambian sus datos, contraseña o tema.
- **Acción principal:** guardar el ajuste actual.
- **Prueba y contenido:** perfil con nombre y correo; contraseña con confirmación; apariencia con tres opciones y estado activo.
- **Dirección elegida:** una sola hoja de ajustes con pestañas y formularios cortos.
- **Momento memorable:** las tarjetas de tema claro/oscuro/sistema.
- **Límites:** no exponer la contraseña; no cambiar el tema de otros usuarios.
