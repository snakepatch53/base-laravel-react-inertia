---
name: IST Sucúa · Base Laravel + React + Inertia
description: Documentación editorial y panel de administración con identidad IST.
colors:
  brand: '#202986'
  brand-deep: '#182063'
  accent: '#079833'
  accent-deep: '#067a29'
  accent-deep-hover: '#056b24'
  accent-soft: '#e6f5ea'
  background: '#f6f8f7'
  background-dark: '#0b1220'
  surface-dark: '#151c2c'
  sidebar: '#111a52'
  sidebar-dark: '#151c2c'
  foreground: '#101828'
  foreground-dark: '#f2f4f7'
  muted: '#5b6472'
  muted-dark: '#9aa4b2'
  line: 'rgba(16, 24, 40, 0.1)'
  line-dark: 'rgba(255, 255, 255, 0.14)'
  lime: '#4ade80'
typography:
  display:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)'
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: '-0.02em'
  body:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 'normal'
  label:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.75rem'
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: '0.2em'
  label-md:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.6875rem'
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: '0.12em'
  label-sm:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.625rem'
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: '0.16em'
  micro:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.5625rem'
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: '0.16em'
rounded:
  sheet: '2px'
  control: '2px'
  md: '12px'
  lg: '24px'
  xl: '32px'
spacing:
  sm: '8px'
  md: '16px'
  lg: '24px'
  xl: '48px'
components:
  button-primary:
    backgroundColor: '{colors.accent-deep}'
    textColor: '#ffffff'
    rounded: '{rounded.lg}'
    padding: '12px 24px'
  button-primary-hover:
    backgroundColor: '{colors.accent-deep-hover}'
  card:
    backgroundColor: '#ffffff'
    textColor: '{colors.foreground}'
    rounded: '{rounded.lg}'
    padding: '24px'
  code-block:
    backgroundColor: '{colors.accent-soft}'
    textColor: '{colors.foreground}'
    rounded: '{rounded.lg}'
    padding: '20px'
  panel-sheet:
    backgroundColor: '#ffffff'
    textColor: '{colors.foreground}'
    rounded: '{rounded.sheet}'
    padding: '20px'
  panel-sidebar:
    backgroundColor: '{colors.sidebar}'
    textColor: '#ffffff'
---

# IST Sucúa · Base Laravel + React + Inertia

## Overview

“Manual de taller / cuaderno de arquitectura”: un sitio de documentación con la claridad de un manual técnico y la calidez de la marca IST. Navy como campo de cabecera y portada, verde como acento de enlace y acción, Inter en todo, y la hoja del logo como marca de agua. La página se lee como una guía: sidebar de navegación, contenido medido y tabla de contenidos. El blog comparte el mismo sistema para que se sienta parte del mismo producto, no un anexo.

El panel es la otra cara del mismo manual: una **mesa de control** con sidebar navy, retícula técnica, hojas blancas de 2px y sombra dura. Cambia la densidad y el tono, no la marca. La biblioteca de componentes vive en `components/common/ui` y se muestra en `/auth/components`.

## Colors

- **Navy `#202986`** es el campo institucional: hero de portada, cabeceras de índice y blog, footer.
- **Verde `#079833`** es el acento de marca; para enlaces y texto pequeño sobre claro usar el verde profundo `#067a29` y su hover `#056b24` para asegurar contraste.
- **Lima `#4ade80`** es el acento secundario sobre navy (kickers, detalles, enlaces en oscuro).
- **Sidebar** `#111a52` en claro y `#151c2c` en oscuro; es más profundo que el navy de marca para separar la navegación del contenido.
- **Superficies:** `#f6f8f7` en claro y `#0b1220` / `#151c2c` en oscuro; las tarjetas son blancas en claro.
- **Texto:** `#101828` en claro y `#f2f4f7` en oscuro; secundario `#5b6472` / `#9aa4b2`.
- **Líneas:** `rgba(16,24,40,.10)` en claro y `rgba(255,255,255,.14)` en oscuro.
- No se usan gradientes de texto ni morado. Los degradados solo aparecen como velo sobre imágenes de portada.

## Typography

- **Inter** en toda la interfaz (`--font-primary`), con fallback de sistema.
- Display: bold, tracking negativo, `text-balance`, escala `clamp()` en portadas.
- Cuerpo: 1rem / 1.6 en la interfaz y prosa de lectura en las guías, con medida de 65–75ch.
- Código: monoespaciada del sistema, tamaño menor, fondo alterno y botón de copiar.
- Etiquetas: 0.75rem, semibold, mayúsculas, tracking `0.2em`; solo para agrupar secciones.
- Jerarquía por peso y tamaño, nunca por gradiente.

## Layout

- Contenedor `max-w-7xl`, padding lateral 1rem / 1.5rem / 2rem.
- Portada: hero navy en dos columnas (texto + tarjeta de código), grilla de grupos de documentación y bloque de blog.
- Guía: tres columnas en desktop — sidebar de navegación (15rem), contenido flexible y tabla de contenidos (13rem). En móvil, el sidebar se vuelve un `<details>` desplegable.
- Índice `/docs`: grilla de tarjetas por grupo.
- Blog: hero navy, grilla de 2 columnas; detalle centrado a 3xl con portada 16:9 y contenido markdown.
- Panel: sidebar de 16rem (5rem colapsado) + header sticky de 5rem + canvas con retícula. Contenido en hojas `panel-sheet`, tablas responsive y formularios de 1–3 columnas. En móvil el sidebar se vuelve un panel deslizante.
- Login: split navy / papel; formulario en hoja clara a la derecha.
- Espaciado: más aire arriba de un título que debajo; secciones de 80–96px.

## Elevation & Depth

- Sistema plano/tonal: bordes suaves, superficies blancas y navy; sombras discretas solo en la tarjeta de código del hero.
- El panel usa sombra dura desplazada (`6px 6px 0`) con tinte navy; en oscuro, sombra negra. Es una elevación de papel, no un glow.
- Sin sombras de color, sin glow, sin neón.
- El sticky del header y del sidebar usa blur y líneas suaves, no sombras profundas.

## Shapes

- Radio de tarjetas: `24px`; contenedores grandes `32px`; inputs `12px`; botones pill.
- El panel usa esquinas de `2px` en hojas, inputs, botones y tablas; es una hoja técnica, no una tarjeta de marketing.
- En el sidebar se usa el **favicon** como marca, a 40px y aclarado con CSS sobre el navy. El nombre va como texto separado; no se usa el lockup completo dentro de un recuadro.
- La hoja del logo se repite como marca de agua en heroes y footer.
- Las ilustraciones del blog son vectoriales, geométricas y con la paleta de marca.

## Components

- **Header:** sticky, fondo claro con blur, logo + “Documentación” + “Blog”, toggle de tema y CTA “Empezar”; menú móvil desplegable.
- **Botones:** pill; primario verde profundo con texto blanco; secundario borde suave.
- **Sidebar de docs:** grupos con etiqueta en mayúsculas y enlaces; el activo usa fondo `brand/10`.
- **TOC:** “En esta página”, solo visible en desktop; enlaces ancla a los `h2`/`h3`.
- **Markdown:** prosa con `@tailwindcss/typography`, ids en encabezados y botón “Copiar” en bloques de código.
- **Blog cards:** portada, etiqueta, título, extracto y “Leer”; sin fecha visible.
- **Panel:** sidebar navy, header con migas y cuenta, `PageHeader`, `StatCard`, `DataTable` responsive, `FormSection` y `FormActions`.
- **Componentes del panel:** `Button`, `Input`, `Select`, `Checkbox`, `Switch`, `Badge`, `Alert`, `Modal`, `Dropdown`, `Avatar`, `Pagination`, `EmptyState`, `ThemeToggle`.
- **ThemeToggle:** control segmentado; en el sidebar muestra icono + “Claro / Oscuro / Auto”, activo con fondo blanco translúcido y acento verde. Sin sombras ni recuadros anidados.
- **Footer:** navy con columnas de documentación, proyecto y enlaces externos.

## Do's and Don'ts

- **Do:** usar los tokens (`bg-background`, `text-foreground`, `bg-brand`, `text-brand-accent-deep`); incluir variantes `dark:`; mantener el contenido estable; verificar contraste.
- **Do:** usar el verde profundo para texto pequeño o botones sobre fondo claro.
- **Do:** escribir la documentación en `docs/*.md` y dejar que el sitio la lea.
- **Do:** reutilizar los componentes de `components/common/ui` y documentar los nuevos en `docs/panel.md`.
- **Do:** usar la marca del árbol sin fondo en el sidebar y mantener el texto inactivo en `white/70` o más.
- **Don't:** fechas, años, “2026”, nombres de autoridades o eventos caducos en la interfaz.
- **Don't:** gradientes de texto, morado, glass decorativo, cards idénticas como estructura de página, todo centrado, texto pequeño con bajo contraste.
- **Don't:** poner el lockup completo del logo dentro de un recuadro blanco en superficies oscuras.
- **Don't:** agregar shadcn, Radix ni otra librería de UI; el panel es propio.
- **Don't:** inventar datos ni duplicar el contenido de `docs/` en componentes.
