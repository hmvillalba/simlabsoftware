# RetroOS 3.0 — Fase 4: rediseño de la landing

**Fecha:** 10/12/2026  
**Base:** RetroOS 3.0 — Fase 3.

## Objetivo

Mejorar la presentación pública del proyecto para que se entienda que RetroOS 3.0 es un laboratorio virtual educativo de diagnóstico, mantenimiento y optimización de computadoras, y no solamente una interfaz retro.

## Cambios realizados

### 1. Portada renovada
- Se reemplazó la portada centrada en texto por una composición de dos columnas: propuesta de valor y captura real del simulador.
- Se creó una identidad visual de laboratorio tecnológico: fondo con retícula, iluminación ambiental, marco de aplicación y detalles inspirados en una consola de sistema.
- Se reforzó el acceso principal al simulador y se agregó un enlace para explorar las funcionalidades.
- Se agregaron indicadores breves: 12 escenarios, 5 idiomas, sin instalación y licencia MIT.
- Se mantuvo una advertencia explícita de que se trata de una simulación educativa que no modifica ni diagnostica el equipo real.

### 2. Nuevo recorrido de aprendizaje
Se agregó una sección que explica la dinámica didáctica en tres pasos:
1. Diagnosticar: observar síntomas y métricas.
2. Intervenir: utilizar las herramientas simuladas.
3. Verificar: volver a medir y justificar el resultado.

La sección está traducida y enlazada desde la navegación en los cinco idiomas.

### 3. SEO y presentación del producto
- Se actualizaron los títulos y descripciones de las cinco páginas para destacar RetroOS 3.0 y su propósito educativo.
- Se mantuvieron metadatos Open Graph, Twitter Cards, datos estructurados, canonical y hreflang.
- Se mantuvo la estructura de URLs y el acceso al simulador independiente de la landing.

### 4. Idiomas
Se conservaron español, español rioplatense, inglés, portugués y francés. Los cinco diccionarios tienen las mismas claves y las páginas generadas no contienen tokens pendientes.

### 5. Arquitectura
- Se mantuvo HTML estático, Tailwind CSS y JavaScript Vanilla.
- No se incorporaron frameworks, bases de datos ni dependencias de ejecución externas.
- Se conservaron los recursos locales y la estrategia de publicación existente para Vercel/Netlify.

## Validaciones

- `node tools/build_landing.mjs`: generado correctamente para los cinco idiomas.
- `node tools/test_landing.mjs`: 211 OK / 0 fallidos.
- `node tools/test_i18n.mjs`: 105 OK / 0 fallidos.
- `node tools/test_offline.mjs`: 40 OK / 0 fallidos.
- `node tools/test_exam_logic.mjs`: 7 OK / 0 fallidos.
- Total: **363 comprobaciones OK / 0 fallidas**.
- Sintaxis de los cinco diccionarios: correcta.

## Limitaciones

- No se pudo ejecutar la compilación Tailwind desde npm en este entorno porque la copia local de `node_modules/tailwindcss` está incompleta. Se actualizó el CSS fuente (`src/landing.css`) y el CSS estático publicado (`assets/landing.css`) para que el artefacto funcione sin depender de una compilación en Vercel.
- No se completó una captura con navegador real. Antes de publicar conviene revisar visualmente escritorio y móvil, especialmente el encabezado, la portada y las tarjetas del recorrido.
- La imagen Open Graph existente no fue rediseñada en esta fase.

## Archivos principales modificados

- `landing/template.html`
- `landing/i18n/es.js`
- `landing/i18n/ar.js`
- `landing/i18n/en.js`
- `landing/i18n/pt.js`
- `landing/i18n/fr.js`
- `src/landing.css`
- `assets/landing.css`
- `es/index.html`, `ar/index.html`, `en/index.html`, `pt/index.html`, `fr/index.html`

## Próxima etapa recomendada

Realizar una revisión visual en navegador de escritorio y móvil, actualizar la imagen Open Graph y, una vez aprobada la presentación, preparar el paquete definitivo para publicar en Vercel.
