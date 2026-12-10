# RetroOS 3.0 — avance de mejoras

**Fecha:** 10/12/2026  
**Base de trabajo:** `optimizacion.zip` entregado por el usuario.

## Cambios realizados

### 1. Panel de Misión en pantallas pequeñas
- Se corrigió el anclaje del panel para que, en anchos de hasta 640 px, use el viewport como referencia.
- Se fijaron márgenes laterales de 8 px, ancho automático y desplazamiento vertical interno.
- Se limitó la altura para reducir el recorte fuera de pantalla.
- Se aumentó el área mínima de interacción de los botones.
- Se mantuvo sin cambios el comportamiento de escritorio.

**Pendiente:** validar visualmente en Chrome/Edge/Firefox y en dispositivos reales. La captura anterior ya no representa el CSS actualizado.

### 2. Transparencia sobre la simulación
- Se corrigió la descripción de la landing en los cinco idiomas para explicar que las herramientas son simuladas.
- Se agregó una advertencia visible: RetroOS es una simulación educativa y no diagnostica ni modifica la computadora real.
- Se ajustaron las descripciones SEO para no dar a entender que el sistema inspecciona una PC real.

### 3. Descripción correcta de la clave docente
- Se reemplazó la expresión incorrecta “guardada cifrada” por “guardada como hash SHA-256 con sal”.
- Se aclaró que es un control local básico y no autenticación segura para datos sensibles.
- Se actualizaron textos de ayuda y confirmación en los archivos fuente encontrados.

**Nota:** no se convirtió este mecanismo en autenticación de servidor. La aplicación sigue siendo local/offline y la protección debe entenderse como separación operativa básica dentro del navegador.

### 4. Compilación multiplataforma
- Se cambiaron los scripts CSS de `package.json` para invocar Tailwind mediante `node node_modules/tailwindcss/lib/cli.js`.
- Esto evita depender de un ejecutable `.bin` que en el ZIP estaba generado para Windows y no podía ejecutarse en el entorno Linux.

## Validación ejecutada

Se ejecutó `npm run build` correctamente y luego `npm run check`:

| Suite | Resultado |
|---|---:|
| Offline | 40 OK / 0 fallidos |
| Landing | 211 OK / 0 fallidos |
| Internacionalización | 105 OK / 0 fallidos |
| **Total** | **356 OK / 0 fallidos** |

Las pruebas son automatizadas y estáticas. No sustituyen la prueba interactiva en navegador.

## Próximo trabajo

1. Prueba funcional real del escritorio, ventanas, arrastre, redimensionamiento y Panel de Misión.
2. Recorrido completo de los 12 escenarios y revisión de la rúbrica.
3. Prueba de examen, persistencia, recuperación y exportación de informes.
4. Recién después, rediseño de la landing y actualización de capturas.
