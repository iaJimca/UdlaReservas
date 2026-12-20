# 05. Sprints

Un bloque por sprint. Lo actualiza el agente al terminar cada historia y lo revisa el equipo al cerrar el sprint ([prompts/04-cerrar-sprint.md](../prompts/04-cerrar-sprint.md)).

## Sprint 1 (semana 12, lun 7 – dom 13 dic)

- **Objetivo:** Tener acceso con cuenta UDLA y la base para consultar espacios.
- **Historias:** HU-11, HU-01, HU-05, HU-04

### Qué se hizo y cierre según el historial

| Historia                                             | Resultado al cierre             | Evidencia o motivo                                                                                                                            | Quién la revisó                             | Commit    |
| ---------------------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | --------- |
| HU-11: iniciar sesión con correo UDLA                | Hecha y publicada               | Inicio simulado y sesión guardada en el navegador; incluido en el commit publicado.                                                           | Pendiente equipo                            | `9ea22b2` |
| HU-01: ver en Inicio los espacios disponibles ahora  | Hecha y publicada               | Inicio y acceso rápido a Explorar; incluido en el commit publicado.                                                                           | Pendiente equipo                            | `9ea22b2` |
| HU-04: filtrar espacios por fecha, horario y tipo    | Pasa a verificación en Sprint 2 | El backlog la marca «Hecha», pero no hay commit de HU-04 en el historial. El código de filtros está en cambios locales y no consta publicado. |                                             | —         |
| HU-05: ver capacidad, equipamiento y horarios libres | Pasa a Sprint 2                 | El backlog la marca «En curso». El detalle está en cambios locales, pero no hay commit de HU-05 en el historial ni consta publicado.          | Erick Espinosa (registro previo; confirmar) | —         |

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** sí sin ayuda
- **Dónde se trabó:** en ningun momento
- **Sugerencia:** mejorara los iconos

### Diferencias con el Figma y decisión

| Diferencia                                                                                                                                            | ¿La dejamos o la corregimos?                   | Dato o razón                                                                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| En Inicio se muestra «Disponible ahora» en vez de «Disponible mañana».                                                                                | La dejamos.                                    | La decisión ya registrada en este sprint prioriza HU-01; en la encuesta, 7 de 10 estudiantes priorizaron la rapidez (`docs/02-investigacion.md`). |
| En Explorar, fecha y hora solo alternan los valores fijos; «Disponibles primero» no reordena y las categorías sin espacios de ejemplo quedan vacías.  | Corregir/verificar como parte de HU-04.        | El criterio de HU-04 pide filtrar por fecha, horario y tipo; el Figma incluye «Disponibles primero» (`docs/03-figma.md`).                         |
| El detalle muestra información y horarios estáticos; no incluye la selección de fecha/hora, el resumen, la nota ni «Confirmar Reserva» del Figma.     | Completar en Sprint 2.                         | El plan del backlog asigna HU-02, HU-03 y HU-06 al Sprint 2. No se registra una decisión para omitir esas interacciones.                          |
| No están implementadas las pantallas de revisión/confirmación ni el contenido de Mis reservas del Figma.                                              | Completar según el plan.                       | HU-02 y HU-06 están planificadas para Sprint 2; HU-07 para Sprint 3 (`docs/04-backlog.md`).                                                       |
| Los accesos por categoría de Inicio no conservan la categoría; las tarjetas destacadas no abren el detalle.                                           | Sin dato; decidir el equipo.                   | El Figma especifica esas acciones, pero no consta una razón en investigación o en los sprints para apartarse.                                     |
| En Explorar, las sugerencias filtran la lista en vez de abrir el detalle; el enlace del mapa no tiene pantalla y no aparecen los favoritos del Figma. | Sin dato; decidir el equipo.                   | No se encontró una justificación en investigación ni una historia específica en el backlog para estas diferencias.                                |
| El acceso «LM» y Perfil no presentan la ventana y todos los datos de perfil del Figma.                                                                | Sin dato; decidir el equipo.                   | No consta una decisión documentada que justifique esta diferencia.                                                                                |
| Se usan glifos de texto en lugar de varios iconos del Figma.                                                                                          | Sin dato; decidir el equipo.                   | No consta una decisión documentada que justifique esta diferencia.                                                                                |
| El fondo de las pantallas es blanco en lugar de `surface-alt`.                                                                                        | Corregir para coincidir con el sistema visual. | `docs/DESIGN.md` define `surface-alt` como fondo de pantalla; `css/estilos.css` aplica `surface` a esas secciones.                                |
| La disponibilidad es simulada, no en tiempo real.                                                                                                     | La dejamos simulada.                           | La disponibilidad en tiempo real está fuera de alcance en `docs/00-proyecto.md`; `docs/07-tecnologia.md` documenta que no hay servidor.           |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): media
- **Qué hace** (baja, media o alta): media

### Al cerrar: qué sigue y qué nos frena

- **Objetivo propuesto para Sprint 2:** completar el flujo de reserva en tres pasos, con horarios elegibles y confirmación guardada (HU-02, HU-03 y HU-06), y verificar/publicar los arrastres HU-04 y HU-05.
- **Historias que pasan:** HU-04 pasa a verificación porque no aparece un commit suyo en el historial, aunque el backlog la marca «Hecha»; HU-05 pasa porque sigue «En curso» y no tiene commit publicado.
- **Qué nos frena:** confirmar con el equipo si HU-04 debe seguir marcada «Hecha» o pasar a verificación/publicación, dado que no consta un commit suyo en el historial.
