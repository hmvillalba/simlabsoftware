# Auditoría funcional, técnica y visual — RetroOS 3.0

**Proyecto auditado:** SimLab Software / RetroOS 3.0  
**Base:** archivos entregados en `optimizacion.zip`  
**Fecha:** 10/12/2026  
**Alcance:** revisión estática del código, estructura, textos, capturas y pruebas automatizadas incluidas en el repositorio. No se modificó el motor del simulador.

---

## 1. Diagnóstico ejecutivo

RetroOS 3.0 ya tiene una base funcional amplia y una arquitectura deliberadamente liviana: HTML, CSS/Tailwind compilado y JavaScript sin framework, con recursos locales. Incluye un escritorio inspirado en Windows 98, herramientas simuladas de diagnóstico, motor de estados, escenarios, modo docente, modo examen, registro de acciones, persistencia local y exportación de informes.

**No conviene reescribirlo ni migrarlo de framework.** La prioridad debe ser mejorar la experiencia de uso, corregir la presentación móvil, aclarar los límites de la simulación y fortalecer la confiabilidad de la evaluación.

La landing no está ausente: ya existe una plantilla multilingüe en `landing/template.html`, cinco diccionarios y páginas generadas (`es/`, `ar/`, `en/`, `pt/`, `fr/`). El trabajo correcto es mejorar esa landing existente, no crear otra estructura paralela.

### Estado general

| Área | Estado | Observación |
|---|---|---|
| Escritorio y ventanas | Conservar / mejorar | Identidad retro clara; revisar distribución y navegación en pantallas chicas. |
| Motor de simulación | Conservar | Hay estado centralizado y actualización periódica; no se justifica reescritura. |
| Escenarios | Conservar / validar | Hay 12 escenarios con síntomas y pasos esperados. Conviene probar cada uno de punta a punta. |
| Herramientas | Conservar / mejorar | Administrador de tareas, monitor, tabla de páginas, disco, MSConfig, CMD y otras. |
| Modo docente | Mejorar | Útil para preparar actividades, pero la clave local no debe presentarse como seguridad fuerte. |
| Modo examen | Mejorar / validar | Registra acciones, toma estado inicial/final, calcula criterios y exporta informes. Requiere pruebas pedagógicas y de consistencia. |
| Persistencia | Conservar / documentar | Usa `localStorage`; los datos quedan asociados al navegador y dispositivo. |
| Offline | Conservar | Recursos locales y prueba automatizada de ausencia de dependencias externas. |
| Multidioma | Conservar | Español, árabe, inglés, portugués y francés con pruebas de paridad. |
| Landing | Rediseñar sobre la existente | Buena base SEO y multilingüe; necesita un mensaje más preciso y una demostración mejor presentada. |

---

## 2. Funcionalidades comprobadas en el código

### 2.1 Escritorio y aplicaciones

El escritorio contiene accesos a Navegador Web, Retro Player, Juegos Retro, Calculadora, Bloc de Notas, Mi PC, Administrador de Tareas, Tabla de Páginas, Desfragmentador, Disk Cleaner, MSConfig, Hardware Shop, CMD, Monitor de Hardware, Manual/Ayuda, Acerca de y Panel Docente.

El sistema de ventanas contempla apertura, cierre, minimización, orden de foco, pestañas en la barra de tareas y controles de redimensionamiento. El CSS define límites de tamaño y comportamiento de ventanas, además de una regla específica para el Panel de Misión en pantallas de hasta 640 px.

### 2.2 Simulación y métricas

El estado simulado contempla, entre otras variables:

- RAM total y utilizada, memoria virtual, swap y page faults.
- Uso de CPU y procesos adicionales.
- Temperatura, eficiencia de refrigeración y thermal throttling.
- Tipo de disco, capacidad, espacio ocupado/libre, fragmentación y archivos temporales.
- Tiempo de arranque.
- Estado de red y problemas de conectividad.
- Conflictos de software, procesos sospechosos y aplicaciones de inicio.
- Presupuesto en escenarios que lo utilizan.

`js/main.js` actualiza el estado cada 800 ms y el reloj cada segundo. `js/simulation.js` contiene el reinicio de estado al cargar un escenario, renderizado de síntomas y actualización de métricas.

### 2.3 Escenarios

`js/state.js` define 12 escenarios. Entre los identificados en el código están:

1. Caso integral.
2. Thrashing y memoria virtual.
3. Ciberseguridad y auditoría.
4. Mantenimiento de hardware y disco.
5. Inicio lento de Windows.
6. Saturación de CPU.
7. HDD lento vs SSD.
8. Sobrecalentamiento por refrigeración.
9. Disco casi lleno.
10. Conflicto de software.
11. Problemas de Red.
12. Actualización con presupuesto limitado.

Cada escenario incluye parámetros iniciales, síntomas y pasos ideales. La landing puede describir los 12, pero conviene que las fichas y los pasos se contrasten con el comportamiento real antes de afirmar que todos se resuelven de una única manera.

### 2.4 Docentes y evaluación

El código incluye:

- Acceso al panel docente.
- Modo solo alumno.
- Inyección de fallas.
- Configuración de escenarios y dificultad.
- Registro de estudiantes (hasta ocho en un grupo), curso y división.
- Inicio, cancelación y finalización del examen.
- Temporizador y bloqueo de cambio de escenario durante el examen.
- Captura de estado inicial/final y registro de acciones.
- Cálculo de criterios y puntuación.
- Historial y exportación en PDF, CSV y TXT.
- Recuperación de una sesión de examen tras recargar la página, mediante almacenamiento local.

**Límite importante:** la lista de estudiantes y la evaluación se gestionan en el navegador. No hay en esta arquitectura una cuenta institucional, servidor de notas ni sincronización automática entre equipos. La landing debe decirlo con claridad para no crear expectativas de plataforma multiusuario.

### 2.5 Idiomas y accesibilidad técnica

El proyecto contiene diccionarios para español, árabe, inglés, portugués y francés. La landing se genera desde una plantilla y diccionarios propios; el simulador tiene sus diccionarios de interfaz y de textos dinámicos.

La plantilla incluye título, descripción, canonical, hreflang, Open Graph, Twitter Card y datos estructurados. Los recursos visuales principales se sirven localmente. También hay una regla para respetar `prefers-reduced-motion`.

---

## 3. Hallazgos y mejoras prioritarias

### P0 — Corregir antes de promocionar como herramienta docente

**1. Aclarar que es una simulación, no un diagnóstico de una PC real.**  
La landing dice que el alumno “repara el problema con herramientas reales de mantenimiento”. Las herramientas y los componentes son simulados dentro del navegador: no inspeccionan ni modifican el hardware o el sistema operativo real del dispositivo. Recomiendo reemplazar “herramientas reales” por “herramientas simuladas inspiradas en utilidades de mantenimiento” y agregar una nota visible: “RetroOS es un laboratorio educativo; no diagnostica ni repara el equipo donde se ejecuta”.

**2. Corregir la descripción de seguridad del panel docente.**  
El texto de la landing afirma que la clave “se guarda cifrada con SHA-256”. En realidad, SHA-256 es una función hash, no cifrado. El código aplica sal y múltiples iteraciones, pero la verificación ocurre en JavaScript y los datos se almacenan en `localStorage`. Además, el código contempla una clave inicial `1234` y el HTML informa ese valor. Esto sirve como control didáctico/operativo básico, no como barrera de seguridad frente a alguien que controla el navegador. Recomiendo describirlo como “acceso local con clave para separar el uso docente del estudiantil” y advertir que no es autenticación segura para datos sensibles.

**3. Corregir el comportamiento móvil del Panel de Misión.**  
La captura móvil incluida muestra el panel parcialmente fuera del borde derecho, con contenido recortado. La regla CSS actual limita el ancho, pero la captura indica que la posición horizontal no queda resuelta para ese viewport. Debe probarse y corregirse el anclaje/posición del panel en móvil, además de revisar ventanas, barra de tareas, tablas y botones táctiles.

### P1 — Mejoras importantes de experiencia y evaluación

**4. Separar claramente las rutas de estudiante y docente.**  
El panel docente tiene funciones de preparación y control que no deberían mezclarse visualmente con el recorrido normal del estudiante. Conviene incorporar un acceso inicial sencillo: “Entrar al laboratorio” y “Herramientas docentes”, manteniendo el escritorio retro como experiencia central.

**5. Mejorar el inicio de una actividad.**  
Al entrar, el estudiante debería poder identificar rápidamente: escenario activo, objetivo, síntomas, herramientas sugeridas (sin revelar la solución) y criterio de finalización. En modo examen, ocultar la pauta puede ser correcto, pero el objetivo de la actividad debería seguir siendo claro.

**6. Auditar la rúbrica de los 12 escenarios.**  
El motor evalúa acciones y estados finales. Hay que verificar que cada escenario tenga criterios coherentes, que las acciones necesarias sean detectables y que no se otorguen puntos por una acción que no resuelve el problema. También hay que comprobar que la dificultad cambie realmente la ayuda o exigencia esperada.

**7. Documentar el almacenamiento local.**  
Explicar que el historial, la configuración y la sesión se guardan en el navegador actual; limpiar datos del navegador puede eliminarlos y no se comparten automáticamente con el docente. Agregar exportación/backup del historial si la práctica docente lo requiere.

**8. Revisar el tamaño y la densidad de ventanas.**  
El estilo Windows 98 es parte de la identidad y debe conservarse, pero conviene ofrecer posiciones iniciales consistentes, evitar que el Panel de Misión tape herramientas y agregar una opción de “restaurar distribución”.

### P2 — Mejoras de producto y presentación

**9. Hacer más visible el valor educativo.**  
La landing debe explicar los aprendizajes: gestión de memoria, procesos, almacenamiento, temperatura, mantenimiento preventivo, conectividad y diagnóstico por evidencias.

**10. Mostrar el flujo real de una práctica.**  
Una secuencia visual de cuatro pasos: observar síntomas → medir → formular hipótesis → intervenir y verificar. Esta explicación comunica mejor el propósito que una lista larga de funciones.

**11. Añadir una sección de requisitos y límites.**  
Indicar navegadores modernos, uso recomendado en PC/notebook, funcionamiento offline y que no se accede al hardware real. Para móvil, presentarlo como acceso complementario y no como experiencia principal hasta completar la adaptación.

**12. Reforzar capturas de pantalla.**  
La captura de escritorio es útil, pero está muy cargada de ventanas y tiene textos pequeños. Preparar una captura principal más limpia y otras capturas por herramienta (monitor, administrador de tareas, tabla de páginas, panel docente). La captura móvil actual no debería utilizarse como imagen promocional hasta corregir el recorte.

---

## 4. Auditoría de la landing existente

### Lo que ya está bien resuelto

- Plantilla única y cinco idiomas.
- Generación automatizada desde `landing/template.html` y `landing/i18n/*.js`.
- SEO básico completo: metadatos, canonical, hreflang, Open Graph, Twitter Card y JSON-LD.
- Enlaces separados para abrir el simulador y visitar el repositorio.
- Secciones de funcionalidades, capturas, escenarios, docentes, inicio, apoyo, licencia y repositorio.
- Fuentes, iconos, CSS e imágenes locales; no depende de CDN para su visualización.
- La raíz de Vercel redirige a `/es/`; el simulador se mantiene en `/index.html`, preservando sus rutas relativas.

### Qué cambiaría en el rediseño

1. **Hero:** título más directo: “Un laboratorio virtual para diagnosticar y optimizar computadoras”. Evitar “rompiéndolas” como mensaje principal; puede quedar como tono secundario si se desea.
2. **Demostración:** mostrar una captura principal menos saturada y un botón inmediato para abrir RetroOS.
3. **Cómo se aprende:** incorporar el ciclo observar, medir, diagnosticar, intervenir y verificar.
4. **Laboratorios:** agrupar herramientas por tema, no solo enumerarlas.
5. **Escenarios:** mostrar los 12 en tarjetas agrupadas por dificultad o área, una vez validados sus nombres y objetivos.
6. **Docentes:** destacar configuración, inyección de fallas, examen e informes; explicar que la gestión es local en el navegador.
7. **Compatibilidad:** priorizar escritorio/notebook; explicar el estado real de la experiencia móvil.
8. **Transparencia:** aclarar que es una simulación educativa y que no accede al hardware real.
9. **CTA final:** repetir “Abrir simulador” y ofrecer el repositorio como opción secundaria.
10. **Multidioma:** mantener los cinco idiomas, actualizando todos los diccionarios en conjunto.

### Estructura propuesta

1. Hero + captura real + CTA.
2. Franja de atributos: gratuito, sin instalación, offline, código abierto.
3. Qué se aprende: CPU, RAM, memoria virtual, disco, temperatura, red y seguridad.
4. Cómo funciona: observar → medir → diagnosticar → reparar en el entorno simulado → verificar.
5. Herramientas del laboratorio.
6. Escenarios prácticos.
7. Experiencia docente y evaluación.
8. Capturas ampliadas / recorrido visual.
9. Requisitos, privacidad local y límites de la simulación.
10. Código abierto, licencia, autor y apoyo.

---

## 5. Pruebas ejecutadas

Se ejecutaron las pruebas automatizadas incluidas en el repositorio:

| Comando | Resultado |
|---|---:|
| `node tools/test_offline.mjs` | 40 correctas, 0 fallidas |
| `node tools/test_landing.mjs` | 105 correctas, 0 fallidas |
| `node tools/test_i18n.mjs` | 105 correctas, 0 fallidas |

Las pruebas cubren estructura offline, recursos locales, generación y estructura de landing, claves de traducción, paridad de idiomas, referencias a escenarios y carga de diccionarios.

**No equivalen a una prueba funcional completa de navegador.** No se ejecutó una batería automatizada de clics/arrastre/resize/escenarios/exámenes en Chromium. Tampoco se verificó en esta auditoría el despliegue remoto en producción. Esas pruebas quedan pendientes.

---

## 6. Plan de trabajo recomendado

### Fase 1 — Correcciones y pruebas funcionales

- Corregir panel y ventanas en móvil.
- Revisar arranque limpio, cambio de escenario y reinicio.
- Probar cada uno de los 12 escenarios desde la carga hasta la resolución.
- Probar todas las herramientas vinculadas a cada criterio de evaluación.
- Probar examen: inicio, bloqueo, temporizador, recarga, cancelación, finalización e informes PDF/CSV/TXT.
- Revisar persistencia y recuperación de datos.
- Ajustar textos sobre autenticación y límites de la simulación.

### Fase 2 — Mejoras de experiencia

- Mejorar distribución inicial del escritorio.
- Agregar ayuda contextual breve.
- Diferenciar recorrido estudiante/docente.
- Mejorar el Panel de Misión y el flujo de práctica.
- Revisar accesibilidad, foco de teclado, etiquetas y contraste.

### Fase 3 — Rediseño de landing

- Mantener el generador actual y sus cinco idiomas.
- Rediseñar el Hero y el recorrido de aprendizaje.
- Crear capturas promocionales actualizadas.
- Agregar transparencia sobre simulación, almacenamiento local y compatibilidad.
- Regenerar páginas, sitemap y metadatos.

### Fase 4 — Validación y publicación

- Ejecutar `npm run build` y `npm run check`.
- Probar localmente en Chrome/Edge/Firefox y tamaños de escritorio/tablet/móvil.
- Verificar enlaces, redirecciones `/` → `/es/` y `/simulador` → `/index.html`.
- Publicar en Vercel y realizar una prueba final del sitio desplegado.

---

## 7. Decisiones que recomiendo mantener

- No migrar a React/Vue ni incorporar backend por ahora.
- Mantener HTML, CSS y JavaScript Vanilla.
- Mantener Tailwind compilado localmente.
- Mantener el simulador en la raíz como `index.html` por sus rutas relativas.
- Mantener la landing generada por plantilla y diccionarios.
- Mantener los cinco idiomas.
- Mantener la ejecución offline y los recursos locales.
- Mantener la estética Windows 98 como identidad del laboratorio.
- No presentar el panel docente como autenticación segura ni la simulación como reparación real del equipo.

**Conclusión:** el proyecto no necesita empezar de nuevo. Necesita una etapa de validación funcional, una mejora concreta de la experiencia móvil y un rediseño de la landing que comunique con precisión su valor educativo. El motor y la arquitectura actual deben preservarse mientras se trabaja sobre esos puntos.

---

## 8. Avance de implementación — 10/12/2026

Se aplicaron correcciones iniciales sobre la base auditada:

- Panel de Misión: anclaje adaptable al viewport para pantallas de hasta 640 px, con desplazamiento interno y controles táctiles más cómodos.
- Landing: se aclaró en los cinco idiomas que las herramientas son simuladas y que RetroOS no diagnostica ni modifica la computadora real.
- Seguridad: se corrigió la terminología sobre SHA-256; se informa que el hash local no constituye autenticación segura.
- Compilación: los scripts de Tailwind ahora invocan el CLI con Node directamente para evitar el wrapper `.bin` específico de Windows incluido en el entorno de trabajo.

Validación posterior a los cambios: `npm run build` correcto y `npm run check` con 356 comprobaciones correctas (40 offline + 211 landing + 105 internacionalización), sin fallos.

**Pendiente:** pruebas interactivas en navegador real. No se debe considerar validado visualmente el arreglo móvil hasta comprobarlo en distintos tamaños y navegadores. El informe de avance completo está en `PROGRESO_RETROOS_FASE1.md`.

---

## Anexo — Hallazgos de la Fase 2 (10/12/2026)

La auditoría funcional posterior detectó inconsistencias en el escenario de Thrashing, en la ponderación de Page Faults, en la detección de diagnósticos de red, en el orden temporal de snapshots y reparaciones, en el carácter opcional de la migración a SSD y en la rúbrica del conflicto de software. Se corrigieron en `js/state.js`, `js/simulation.js` y `js/exam.js`. El detalle y las pruebas quedan documentados en `PROGRESO_RETROOS_FASE2.md`.
