---
version: 1
slug: "resources-js-pages-session-leads-tsx"
primary_target: "resources/js/pages/session/leads.tsx"
related_targets: ["resources/js/components/common/ui/modal.tsx","resources/js/pages/session/home.tsx"]
---

# Leads del panel

- **Scope:** `GET /auth/leads`, bandeja de contactos.
- **Modo:** Operate.
- **Audiencia y trabajo:** administradores que revisan los contactos recibidos y eliminan los que ya no necesitan.
- **Acción principal:** abrir el detalle de un lead. Secundaria: eliminarlo.
- **Prueba y contenido:** etiqueta, persona, correo, teléfono, motivo, fecha y contenido completo del JSON.
- **Dirección elegida:** bandeja en hoja técnica y detalle en modal, igual que el resto del panel.
- **Momento memorable:** el detalle recorre el contenido del lead con etiquetas legibles.
- **Límites:** el contenido es libre; no inventar campos ni estados de respuesta.
