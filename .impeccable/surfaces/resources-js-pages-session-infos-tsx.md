---
version: 1
slug: "resources-js-pages-session-infos-tsx"
primary_target: "resources/js/pages/session/infos.tsx"
related_targets: ["resources/js/components/session/form/image-upload.tsx","resources/js/components/common/ui/form-field.tsx"]
---

# Información del sitio

- **Scope:** `GET /auth/infos`, ajustes de la tabla `Info`.
- **Modo:** Operate.
- **Audiencia y trabajo:** administradores que actualizan identidad, contacto e integraciones sin tocar seeders.
- **Acción principal:** guardar cambios. Secundaria: ver el sitio.
- **Prueba y contenido:** campos reales agrupados en Identidad, Contacto e Integraciones; imágenes con preview, textos y credenciales con toggle.
- **Dirección elegida:** formulario por secciones en hojas técnicas, con etiquetas en mayúsculas y ayudas breves.
- **Momento memorable:** la sección de identidad con logo y favicon enmarcados.
- **Límites:** las credenciales no se muestran en el frontend; no agregar campos que no existan en la base.
