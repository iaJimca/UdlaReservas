#!/bin/bash
# Requiere GitHub CLI (gh auth login). Ejecutar dentro del repositorio.
set -e
# Escriban aqui sus usuarios de GitHub (sin @):
ISMAEL="iaJimca"
ERICK="ErickEspinosa-del"

gh label create Debe --color b60205 --force
gh label create 'Debería' --color d93f0b --force
gh label create 'Podría' --color fbca04 --force
gh label create 'No esta vez' --color cccccc --force
gh label create S --color 0e8a16 --force
gh label create M --color 1d76db --force
gh label create L --color 5319e7 --force
gh label create 'Sprint 1' --color c5def5 --force
gh label create 'Sprint 2' --color c5def5 --force
gh label create 'Sprint 3' --color c5def5 --force
gh label create 'Sprint 4' --color c5def5 --force
gh issue create --title 'HU-01 Ver espacios disponibles ahora' --body '**Historia:** Como estudiante, quiero ver en Inicio los espacios disponibles ahora para reservar sin buscar.

**Criterio de aceptación:** Dado que abro la app con sesión iniciada, cuando entro a Inicio, entonces veo al menos un espacio disponible ahora y un botón de reserva rápida que lleva a Explorar espacios.

**Origen:** Pruebas con usuarios: 7 encuestados priorizan la rapidez al reservar.' --label Debe --label S --label 'Sprint 1' ${ISMAEL:+--assignee "$ISMAEL"}
gh issue create --title 'HU-02 Reservar en tres pasos' --body '**Historia:** Como estudiante, quiero reservar en tres pasos (explorar, elegir fecha y hora, confirmar) para terminar más rápido que en Udla+.

**Criterio de aceptación:** Dado que elegí un espacio con horario libre, cuando confirmo, entonces la reserva queda guardada tras recorrer solo tres pantallas y el tiempo medio en pruebas es menor a 2:30 min.

**Origen:** Pruebas con usuarios: 1:30 min en UdlaReservas vs 4:45 min en Udla+.' --label Debe --label M --label 'Sprint 2' ${ERICK:+--assignee "$ERICK"}
gh issue create --title 'HU-03 Ver horarios ocupados' --body '**Historia:** Como estudiante, quiero ver los horarios ocupados atenuados en el calendario para saber qué horas puedo reservar.

**Criterio de aceptación:** Dado que estoy en el detalle de un espacio, cuando selecciono una fecha, entonces los horarios reservados aparecen atenuados y no se pueden seleccionar.

**Origen:** Pruebas con usuarios: 4 estudiantes no saben qué horarios están reservados.' --label Debe --label M --label 'Sprint 2' ${ISMAEL:+--assignee "$ISMAEL"}
gh issue create --title 'HU-04 Filtrar espacios' --body '**Historia:** Como estudiante, quiero filtrar espacios por fecha, horario y tipo para encontrar rápido el que necesito.

**Criterio de aceptación:** Dado que estoy en Explorar espacios, cuando aplico filtros de fecha, horario o tipo, entonces la lista muestra solo los espacios que cumplen todos los filtros activos.

**Origen:** Pruebas con usuarios: los filtros tenían bugs en el prototipo.' --label Debe --label M --label 'Sprint 1' ${ISMAEL:+--assignee "$ISMAEL"}
gh issue create --title 'HU-05 Consultar detalle de un espacio' --body '**Historia:** Como estudiante, quiero ver capacidad, equipamiento y horarios libres de un espacio para saber si me sirve antes de reservar.

**Criterio de aceptación:** Dado que selecciono un espacio, cuando se abre su detalle, entonces veo capacidad, equipamiento, ubicación y horarios libres.

**Origen:** Pruebas con usuarios: la encuesta pidió conocer las características del lugar.' --label 'Debería' --label S --label 'Sprint 1' ${ERICK:+--assignee "$ERICK"}
gh issue create --title 'HU-06 Confirmación clara de la reserva' --body '**Historia:** Como estudiante, quiero una confirmación con espacio, fecha, hora y código para estar seguro de que mi reserva quedó hecha.

**Criterio de aceptación:** Dado que confirmé una reserva, cuando el sistema la registra, entonces veo espacio, fecha, hora y código, y la reserva aparece en Mis reservas.

**Origen:** Pruebas con usuarios: 3 estudiantes priorizan la claridad de la confirmación.' --label Debe --label S --label 'Sprint 2' ${ISMAEL:+--assignee "$ISMAEL"}
gh issue create --title 'HU-07 Ver mis reservas e historial' --body '**Historia:** Como estudiante, quiero ver mis reservas próximas y mi historial para llevar el control de mis espacios.

**Criterio de aceptación:** Dado que tengo reservas registradas, cuando abro Mis reservas, entonces veo las próximas separadas del historial, ordenadas por fecha.

**Origen:** Requisito del caso (confirmar).' --label 'Debería' --label M --label 'Sprint 3' ${ERICK:+--assignee "$ERICK"}
gh issue create --title 'HU-08 Volver a reservar desde el historial' --body '**Historia:** Como estudiante, quiero repetir una reserva anterior desde el historial para no rehacer todo.

**Criterio de aceptación:** Dado que tengo una reserva pasada, cuando pulso '"'"'volver a reservar'"'"', entonces se abre la reserva con espacio y hora precargados, listos para elegir fecha y confirmar.

**Origen:** Pruebas con usuarios: 4 estudiantes lo pidieron en la encuesta.' --label 'Debería' --label S --label 'Sprint 3' ${ERICK:+--assignee "$ERICK"}
gh issue create --title 'HU-09 Cancelar una reserva' --body '**Historia:** Como estudiante, quiero cancelar una reserva que no usaré para liberar el espacio a otros.

**Criterio de aceptación:** Dado que tengo una reserva próxima, cuando la cancelo y confirmo, entonces desaparece de Próximas y el horario vuelve a verse libre.

**Origen:** Evaluación heurística: control y libertad del usuario (confirmar); requisito del caso (confirmar).' --label 'Debería' --label M --label 'Sprint 3' ${ISMAEL:+--assignee "$ISMAEL"}
gh issue create --title 'HU-10 Añadir reserva al calendario' --body '**Historia:** Como estudiante, quiero añadir mi reserva al calendario del teléfono para no olvidarla.

**Criterio de aceptación:** Dado que tengo una reserva confirmada, cuando pulso '"'"'Añadir a mi calendario'"'"', entonces se crea un evento con espacio, fecha y hora correctos.

**Origen:** Prototipo del Progreso 2.' --label 'Podría' --label S --label 'Sprint 4' ${ISMAEL:+--assignee "$ISMAEL"}
gh issue create --title 'HU-11 Iniciar sesión con cuenta UDLA' --body '**Historia:** Como estudiante, quiero iniciar sesión con mi correo UDLA para que mis reservas queden en mi cuenta.

**Criterio de aceptación:** Dado que tengo un correo institucional válido, cuando ingreso mis credenciales, entonces accedo a Inicio; con credenciales inválidas veo un mensaje de error claro.

**Origen:** Requisito del caso (confirmar).' --label Debe --label M --label 'Sprint 1' ${ERICK:+--assignee "$ERICK"}
gh issue create --title 'HU-12 Recordatorio antes de la reserva' --body '**Historia:** Como estudiante, quiero un recordatorio antes de mi reserva para llegar a tiempo.

**Criterio de aceptación:** Dado que tengo una reserva próxima, cuando faltan 30 minutos, entonces recibo una notificación con espacio y hora.

**Origen:** Evaluación heurística (confirmar).' --label 'No esta vez' --label L ${ISMAEL:+--assignee "$ISMAEL"}
