# 04. Backlog (Taller ágil, semana 11)

Copien aquí su backlog del Taller ágil, ya con las correcciones de la ficha INVEST. El agente solo construye historias que estén en esta tabla.

- **Product Owner:** rota por sprint (Sprint 1: Ismael Jiménez; Sprint 2: Erick Espinosa; Sprint 3: Ismael Jiménez; Sprint 4: Erick Espinosa)
- **Scrum Master:** rota por sprint (Sprint 1: Erick Espinosa; Sprint 2: Ismael Jiménez; Sprint 3: Erick Espinosa; Sprint 4: Ismael Jiménez)
- **Revisión INVEST:** el equipo vecino no sugirió cambios. El equipo añadió por su cuenta HU-12 (recordatorio antes de la reserva).
- **Tablero:** https://github.com/users/iaJimca/projects/5

| Id | Historia (Como..., quiero..., para...) | Criterio de aceptación (Dado..., cuando..., entonces...) | Origen (dato o hallazgo, con su n) | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| HU-01 | Como estudiante, quiero ver en Inicio los espacios disponibles ahora para reservar sin buscar. | Dado que abro la app con sesión iniciada, cuando entro a Inicio, entonces veo al menos un espacio disponible ahora y un botón de reserva rápida que lleva a Explorar espacios. | Pruebas con usuarios: 7 de 10 encuestados priorizan la rapidez al reservar; 3 de 3 entrevistados entendieron la app rápido. | Debe | S | 1 | Pendiente |
| HU-02 | Como estudiante, quiero reservar en tres pasos (explorar, elegir fecha y hora, confirmar) para terminar más rápido que en Udla+. | Dado que elegí un espacio con horario libre, cuando confirmo, entonces la reserva queda guardada tras recorrer solo tres pantallas y el tiempo medio en pruebas es menor a 2:30 min. | Pruebas con usuarios: 1:30 min en UdlaReservas vs 4:45 min en Udla+; 2:10 min en usuarios nuevos. | Debe | M | 2 | Pendiente |
| HU-03 | Como estudiante, quiero ver los horarios ocupados atenuados en el calendario para saber qué horas puedo reservar. | Dado que estoy en el detalle de un espacio, cuando selecciono una fecha, entonces los horarios reservados aparecen atenuados y no se pueden seleccionar. | Pruebas con usuarios: 4 de 10 estudiantes en la encuesta no saben qué horarios están reservados. | Debe | M | 2 | Pendiente |
| HU-04 | Como estudiante, quiero filtrar espacios por fecha, horario y tipo para encontrar rápido el que necesito. | Dado que estoy en Explorar espacios, cuando aplico filtros de fecha, horario o tipo, entonces la lista muestra solo los espacios que cumplen todos los filtros activos. | Pruebas con usuarios: los filtros tenían bugs en el prototipo; 5 estudiantes dependieron de ellos en la tarea de reserva. | Debe | M | 1 | Pendiente |
| HU-05 | Como estudiante, quiero ver capacidad, equipamiento y horarios libres de un espacio para saber si me sirve antes de reservar. | Dado que selecciono un espacio, cuando se abre su detalle, entonces veo capacidad, equipamiento, ubicación y horarios libres. | Pruebas con usuarios: la encuesta pidió conocer las características del lugar. | Debería | S | 1 | Pendiente |
| HU-06 | Como estudiante, quiero una confirmación con espacio, fecha, hora y código para estar seguro de que mi reserva quedó hecha. | Dado que confirmé una reserva, cuando el sistema la registra, entonces veo espacio, fecha, hora y código, y la reserva aparece en Mis reservas. | Pruebas con usuarios: 3 de 10 estudiantes ponen la claridad de la confirmación como segunda prioridad. | Debe | S | 2 | Pendiente |
| HU-07 | Como estudiante, quiero ver mis reservas próximas y mi historial para llevar el control de mis espacios. | Dado que tengo reservas registradas, cuando abro Mis reservas, entonces veo las próximas separadas del historial, ordenadas por fecha. | Pantalla original, manteniendo un orden jerárquico correcto para que el uso de UdlaReservas sea lo más intuitivo. | Debería | M | 3 | Pendiente |
| HU-08 | Como estudiante, quiero repetir una reserva anterior desde el historial para no rehacer todo. | Dado que tengo una reserva pasada, cuando pulso "volver a reservar", entonces se abre la reserva con espacio y hora precargados, listos para elegir fecha y confirmar. | Pruebas con usuarios: 4 de 10 estudiantes quieren volver a reservar desde el historial. | Debería | S | 3 | Pendiente |
| HU-09 | Como estudiante, quiero cancelar una reserva que no usaré para liberar el espacio a otros. | Dado que tengo una reserva próxima, cuando la cancelo y confirmo, entonces desaparece de Próximas y el horario vuelve a verse libre. | Hallazgo de evaluación heurística: control y libertad del usuario. El estudiante puede cancelar hasta 30 minutos antes de la reserva. | Debería | M | 3 | Pendiente |
| HU-10 | Como estudiante, quiero añadir mi reserva al calendario del teléfono para no olvidarla. | Dado que tengo una reserva confirmada, cuando pulso "Añadir a mi calendario", entonces se crea un evento con espacio, fecha y hora correctos. | Adición al prototipo para garantizar la asistencia del estudiante o hacer el reporte correspondiente por su inasistencia. | Podría | S | 4 | Pendiente |
| HU-11 | Como estudiante, quiero iniciar sesión con mi correo UDLA para que mis reservas queden en mi cuenta. | Dado que tengo un correo institucional válido, cuando ingreso mis credenciales, entonces accedo a Inicio; con credenciales inválidas veo un mensaje de error claro. | Los usuarios valoran más la rapidez al momento de reservar (7 de 10 encuestados); una app que mantenga una sesión iniciada con el correo institucional lo cumple. | Debe | M | 1 | Pendiente |
| HU-12 | Como estudiante, quiero un recordatorio antes de mi reserva para llegar a tiempo. | Dado que tengo una reserva próxima, cuando faltan 30 minutos, entonces recibo una notificación con espacio y hora. | Adición al prototipo para garantizar la asistencia del estudiante o hacer el reporte correspondiente por su inasistencia. | Podría | L | 3 | Pendiente |

Estados: Pendiente, En curso, Hecha (cumple su criterio y está publicada), No esta vez.

## Plan de sprints

| Sprint | Semana | Objetivo en una frase | Historias |
|---|---|---|---|
| 1 | 12 (lun 7 – dom 13 dic) | Tener acceso con cuenta UDLA y la base para consultar espacios. | HU-11, HU-01, HU-05, HU-04 |
| 2 | 13 (lun 14 – dom 20 dic) | Completar el flujo de reserva de tres pasos con horarios ocupados visibles y confirmación clara. | HU-03, HU-02, HU-06 |
| 3 | 14 (lun 4 – dom 10 ene) | Permitir gestionar las reservas hechas: verlas, cancelarlas y repetirlas. | HU-07, HU-09, HU-08, HU-12 |
| 4 | 15 (lun 11 – dom 17 ene) | Pulir el producto, repetir las pruebas con usuarios y cerrar pendientes. | HU-10 y corrección de errores |