# RetroOS 3.0 — Fase 3: experiencia móvil y organización del escritorio

**Fecha:** 10/12/2026  
**Base:** RetroOS 3.0 mejorado — Fase 2.

## Objetivo

Resolver los problemas de usabilidad visibles en pantallas pequeñas sin alterar la estética Windows 98 ni la arquitectura del simulador.

## Cambios realizados

### 1. Escritorio móvil
- Se reorganizaron los iconos en dos columnas.
- Se cambió el flujo de columnas a filas para evitar una distribución irregular.
- Se reservaron áreas superiores e inferiores para el panel de misión y la barra de tareas.
- Se habilitó desplazamiento vertical del escritorio cuando no entran todos los accesos directos.
- Se mejoró el área táctil de los iconos.

### 2. Panel de misión
- En móviles comienza plegado y deja visible su encabezado.
- Se agregó un control accesible para expandirlo y contraerlo.
- Al expandirse, permite desplazarse por sus métricas sin desbordar la pantalla.
- En escritorio conserva su comportamiento anterior.

### 3. Ventanas
- En móviles las ventanas de aplicaciones pasan a ocupar el ancho disponible.
- Se limita su altura al área visible por encima de la barra de tareas.
- El contenido puede desplazarse dentro de la ventana.
- Se desactiva el arrastre y redimensionamiento táctil en pantallas pequeñas para evitar que una ventana quede fuera de pantalla.
- Se mantiene el comportamiento de ventanas flotantes en escritorio.

### 4. Barra de tareas
- Se limita el ancho de las pestañas de aplicaciones para conservar visible el botón Inicio y el indicador de RAM.
- Se oculta el reloj en pantallas estrechas para evitar compresión de controles.
- El menú Inicio puede desplazarse si sus opciones superan la altura disponible.

## Validaciones

- `node --check js/windows.js`: correcto.
- `node --check js/exam.js`: correcto.
- `node --check js/simulation.js`: correcto.
- `node tools/test_offline.mjs`: 40 OK / 0 fallidos.
- `node tools/test_landing.mjs`: 211 OK / 0 fallidos.
- `node tools/test_exam_logic.mjs`: 7 OK / 0 fallidos.
- Total de pruebas ejecutadas en esta fase: 258 OK / 0 fallidas.
- No se modificó el motor de escenarios ni las reglas de evaluación de la Fase 2.

## Limitaciones de validación

No se pudo completar una captura automatizada de Chromium en este entorno. La compilación global tampoco pudo ejecutarse porque la instalación local de dependencias quedó incompleta y no está disponible el ejecutable de Tailwind. Los cambios de esta fase se concentran en `css/win98.css`, `index.html` y `js/windows.js`; la hoja CSS compilada de Tailwind no requiere regeneración para estos cambios.

Antes de publicar, probar en navegador real al menos: apertura de Administrador de tareas y Monitor HW en móvil, expansión del Panel de Misión, menú Inicio, desplazamiento de tablas y retorno a escritorio.

## Próxima etapa

Rediseño de la landing de RetroOS, reutilizando la arquitectura multilingüe existente y creando una identidad visual propia para el laboratorio.
