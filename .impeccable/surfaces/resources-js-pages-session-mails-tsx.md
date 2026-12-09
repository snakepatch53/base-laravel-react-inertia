---
version: 1
slug: "resources-js-pages-session-mails-tsx"
primary_target: "resources/js/pages/session/mails.tsx"
related_targets: ["resources/js/components/common/ui/modal.tsx","resources/js/components/common/ui/table.tsx"]
---

# Mensajes del panel

- **Scope:** `GET /auth/mails`, bandeja de contactos.
- **Modo:** Operate.
- **Audiencia y trabajo:** administradores que revisan consultas y deciden si responden o eliminan.
- **Acción principal:** leer un mensaje. Secundaria: eliminarlo.
- **Prueba y contenido:** remitente, correo, teléfono, motivo, fecha y mensaje completo; paginación.
- **Dirección elegida:** bandeja en hoja técnica y detalle en modal; acciones visibles en cada fila.
- **Momento memorable:** el detalle limpio con el mensaje en bloque de lectura.
- **Límites:** no inventar estados de respuesta; el correo se abre con `mailto:` si se agrega.
