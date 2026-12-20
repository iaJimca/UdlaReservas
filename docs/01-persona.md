# 01. Persona y hallazgos del Progreso 1

## Persona

| Campo                     | Contenido                                                                                                                                                                                                                                                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nombre y edad             | Daniel Morales, 21 años                                                                                                                                                                                                                                                                                                  |
| Ocupación y contexto      | Daniel cursa una carrera universitaria y suele reunirse con sus compañeros para realizar trabajos grupales. Organiza sus actividades desde el celular y necesita aprovechar los espacios libres entre clases.                                                                                                            |
| Objetivo con la interfaz  | "Quiero saber rápido si hay una sala libre en mis horas libres, reservarla en pocos minutos y estar seguro de que mi reserva quedó registrada. Además, necesito que el espacio sea adecuado para el número de personas de mi grupo."                                                                                     |
| Frustraciones             | • No sabe con claridad si hay salas disponibles en sus horas libres sin revisar muchas pantallas. • El proceso de reserva le toma más tiempo del que tiene entre clases. • Le cuesta encontrar un espacio que se ajuste al tamaño de su grupo. • Al terminar, no queda claro si la reserva fue registrada correctamente. |
| Dispositivo y habilidades | Celular. • Consulta información durante breves pausas entre clases. • Prefiere botones reconocibles, textos cortos y opciones visibles. • Espera recibir una respuesta inmediata después de cada acción. • No desea aprender un procedimiento complicado para una tarea ocasional.                                       |
| De dónde sale             | Entrevistas y encuestas                                                                                                                                                                                                                                                                                                  |

## Escenario

Daniel tiene una hora libre entre clases y quiere reunirse con tres compañeros para avanzar un trabajo grupal. Desde el celular abre UdlaReservas y elige el tipo de espacio que necesita. Ve un calendario donde las horas ocupadas aparecen atenuadas y solo puede tocar los bloques libres, así que sabe al instante qué horario le sirve. Elige el suyo y pasa al resumen, donde revisa el espacio, la fecha y la hora. Confirma con un único botón y la app le muestra enseguida que la reserva quedó registrada. Después la encuentra en "Mis reservas" y va a la sala sin dudas.

## Hallazgos de la evaluación heurística (Nielsen)

| #   | Heurística                                             | Problema observado (pantalla y elemento)                                                                                                                                             | Gravedad (0 a 4) |
| --- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| 1   | Visibilidad del estado del sistema                     | En el sistema actual de Udla+ no hay retroalimentación visual en tiempo real sobre la disponibilidad de horarios: el usuario no sabe qué horas están libres hasta intentar reservar. | 3                |
| 2   | Prevención de errores / Control y libertad del usuario | Cualquier error menor en el formulario de reserva obliga a reiniciar todo el proceso.                                                                                                | 3                |
| 3   | Diseño estético y minimalista                          | El formulario de reserva es extenso y está en una sola página, lo que genera alta carga cognitiva para quien tiene pocos minutos entre clases.                                       | 3                |

## Patrones de Tidwell que usaron o propusieron

- **Wizard (Asistente):** el formulario largo se divide en un flujo guiado de tres pasos cortos (elegir el recurso, elegir horario, confirmar), para reducir la carga cognitiva.
- **Disabled Irrelevant Things (Deshabilitar lo irrelevante):** en el calendario, las horas ocupadas aparecen atenuadas y no se pueden tocar, lo que evita la doble reserva.
- **Prominent "Done" Button (Botón "Listo" destacado):** el paso de resumen tiene un único botón de acción principal para confirmar la reserva al instante.
- **Instant Gratification (Gratificación instantánea):** al confirmar, la app responde de inmediato en la misma pantalla.
