# RetroOS 3.0 — Fase 2: auditoría funcional y correcciones

**Fecha:** 10/12/2026  
**Base:** RetroOS 3.0 mejorado — Fase 1.

## Alcance de esta fase

Se revisaron las configuraciones de los 12 escenarios, la captura de estados inicial/final, las reglas de puntuación, la secuencia de diagnóstico y reparación, la verificación posterior, y la presentación de criterios en los informes.

## Hallazgos y correcciones

### 1. Escenario 2: no generaba Thrashing real

**Hallazgo:** el escenario se describía como un caso de saturación de memoria virtual, pero comenzaba con 512 MB de RAM y aproximadamente 310 MB de procesos de inicio activos. Sin una carga adicional, el motor no necesariamente entraba en swap ni generaba Page Faults.

**Corrección:** se agregó una carga de swap simulada de 450 MB (`injectedSwapMB`) al escenario 2. `loadScenario()` ahora toma ese valor desde la configuración del escenario. La ampliación de RAM permite salir de la condición de swap y coincide con el objetivo didáctico de la práctica.

### 2. Page Faults sumaba puntos en escenarios que no eran de memoria

**Hallazgo:** el criterio de Page Faults se agregaba a todos los exámenes y se aprobaba automáticamente cuando no había swap. Eso aumentaba el denominador y otorgaba puntos sin que el tema fuera parte del problema.

**Corrección:** ahora el criterio solo se incorpora cuando el estado inicial presenta presión de memoria (`swapping` o uso superior al 85%).

### 3. Diagnóstico de red no se reconocía como diagnóstico previo

**Hallazgo:** `ipconfig`, `ping`, `nslookup`, `netstat` y comandos de diagnóstico propios de red podían ser utilizados antes de reparar, pero la rúbrica solo reconocía `tasklist` y `systeminfo` para esa evidencia.

**Corrección:** se amplió la detección de comandos diagnósticos. Un `ipconfig` anterior a `network_fix`, por ejemplo, ahora acredita diagnóstico antes de intervenir.

### 4. Snapshot anterior a la reparación acreditaba verificación posterior

**Hallazgo:** bastaba con tomar cualquier snapshot, incluso antes de reparar, para aprobar el criterio de verificación posterior.

**Corrección:** el snapshot ahora cuenta como verificación únicamente si se registra después de la primera acción correctiva. También se conserva la posibilidad de verificar revisando herramientas diagnósticas después de reparar.

### 5. Migración a SSD marcada como opcional, pero penalizaba

**Hallazgo:** la rúbrica sumaba puntos máximos por migrar HDD a SSD en determinados casos, aunque el propio criterio y las instrucciones la presentaban como opcional. No migrar reducía la nota.

**Corrección:** la migración se informa como criterio opcional y queda fuera del máximo de puntos. Los informes de pantalla, TXT, CSV y PDF la identifican como opcional, no como un incumplimiento.

### 6. Escenario 10: conflicto de software exigía reducir el tiempo de arranque

**Hallazgo:** deshabilitar la aplicación conflictiva resolvía el problema descrito, pero la rúbrica también exigía una reducción del tiempo de arranque para otorgar el puntaje completo. Esa reducción no forma parte necesaria del escenario.

**Corrección:** cuando el escenario inicial presenta conflicto y el alumno deshabilita la aplicación conflictiva, el criterio se considera resuelto aunque el tiempo de arranque no cambie.

## Pruebas incorporadas

Se agregó `tools/test_exam_logic.mjs` y se incorporó a `npm run check`.

La nueva suite verifica:

1. Page Faults no se evalúa en escenarios sin presión de memoria.
2. `ipconfig` antes de reparar cuenta como diagnóstico.
3. Un snapshot anterior a reparar no acredita verificación posterior.
4. Un snapshot posterior a reparar sí acredita verificación.
5. Resolver un conflicto de software no exige reducir el tiempo de arranque.
6. La opción SSD no cambia el máximo de puntos ni penaliza quedarse en HDD.
7. El escenario 2 configura swap inducido.

## Validación ejecutada

- `npm run build`: correcto.
- `npm run check`: correcto.
- Suite offline: 40 OK.
- Suite landing: 211 OK.
- Suite internacionalización: 105 OK.
- Suite de lógica de examen: 7 OK.
- **Total: 363 comprobaciones OK, 0 fallidas.**
- `node --check` sobre los archivos JavaScript de aplicación y diccionarios: correcto.

## Pendiente

- Prueba interactiva completa del escritorio y sus ventanas en un navegador.
- Ejecutar recorridos manuales de los 12 escenarios y contrastar sus notas con las soluciones docentes.
- Verificar los informes descargados en navegadores de escritorio y móvil.
- Rediseñar la landing y actualizar las capturas una vez cerrada la validación funcional.
- Publicar la versión revisada en Vercel; no se realizó ningún despliegue desde esta etapa.

## Nota de alcance

Esta fase corrige inconsistencias concretas en la simulación y la rúbrica. No cambia la arquitectura tecnológica, no elimina funcionalidades y no reemplaza el aspecto retro del escritorio.
