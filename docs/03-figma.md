# 03. Prototipo de Figma

- **Enlace al archivo de Figma:** https://www.figma.com/design/HaDtF6Wlukved1Up1fopdu/UdlaReservas?node-id=0-1&t=f0zDh5ADi0VSk6RU-1

- **Flujo principal:** Inicio de sesión → Inicio → Explorar espacios → Detalle del espacio → Revisión y confirmación → Mis reservas

## Pantallas

Por cada pantalla del flujo principal: una captura en `docs/figma/` y sus textos exactos. El agente usa estos textos tal cual.

### Pantalla 0: Inicio de sesión

![Inicio de sesión](figma/00-inicio-sesion.png)

- **Para qué sirve:** entrar con el correo UDLA para que las reservas queden en la cuenta del usuario (HU-11). Es la primera pantalla de la app.
- **Textos exactos:**
  - Logo: ícono rojo de la app, con el nombre "UdlaReservas"
  - Subtítulo: "Accede con tu cuenta estudiantil"
  - Campo 1: etiqueta "Correo del estudiante", texto de ejemplo "Escribe tu correo institucional"
  - Campo 2: etiqueta "Contraseña", texto de ejemplo "Escribe tu contraseña"
  - Botón rojo: "Iniciar sesión"
- **No tiene:** enlace de "Olvidé mi contraseña", botón de registro ni opción de mostrar la contraseña. El agente no debe agregarlos.
- **Mensaje de error** (credenciales inválidas): "Correo o contraseña incorrectos. Revisa tus datos e inténtalo de nuevo." los mensajes de error tienen que estar en rojo
- **Qué pasa al tocar cada botón:**
  - "Iniciar sesión" con credenciales válidas lleva a la pantalla 1 (Inicio), con el usuario de ejemplo Lucía Martínez, y guarda la sesión en `localStorage` para no volver a pedirla.
  - "Iniciar sesión" con credenciales inválidas muestra el mensaje de error y se queda en esta pantalla.
  - Si ya hay una sesión guardada, la app abre directo en la pantalla 1.
- **Cómo se valida (simulado, sin servidor):** _(Propuesto.)_ el correo debe tener formato válido y terminar en el dominio institucional @udla.edu.ec y la contraseña no debe estar vacía. Cualquier combinación que cumpla eso entra como Lucía Martínez. No se guarda la contraseña.

### Pantalla 1: Inicio

![Inicio](figma/01-inicio.png)

- **Para qué sirve:** punto de partida de la app. Muestra los tipos de espacio, sugiere espacios disponibles y permite ir rápido a reservar.
- **Textos exactos:**
  - Encabezado: "UDLA R", "Campus Udla Park", iniciales "LM".
  - "Lunes, 19 de octubre · Hola, Lucía"
  - Título: "Tu campus, a tu ritmo."
  - Banner rojo: "Un espacio para cada plan." / "Encuentra el tuyo y reserva"
  - "¿Qué necesitas hoy?": "Salas de estudio · 12 espacios", "Laboratorios de informática · 6 espacios", "Canchas · 4 espacios", "Audiovisuales · 5 espacios"
  - "Espacios destacados" y enlace "Ver todos"
  - Tarjeta: "Disponible mañana", "SALAS DE ESTUDIO", "Sala Colaborativa 04", "Biblioteca Udla Park · 6 personas"
  - Tarjeta: "CANCHAS", "Cancha Polideportiva 02", "Libre hoy desde las 18:00"
  - Barra inferior: "Inicio", "Explorar", "Mis reservas", "Perfil"
- **Qué pasa al tocar cada botón:**
  - Banner rojo "Encuentra el tuyo y reserva" lleva a la pantalla 2.
  - Cada tarjeta de tipo de espacio lleva a la pantalla 2 con ese tipo seleccionado.
  - Tarjeta de espacio destacado lleva a la pantalla 3.
  - "Explorar" y "Mis reservas" en la barra inferior llevan a las pantallas 2 y 5.

### Pantalla 2: Explorar espacios

![Explorar espacios](figma/02-explorar.png)

- **Para qué sirve:** buscar y filtrar espacios por tipo, fecha y horario, viendo la disponibilidad.
- **Textos exactos:**
  - Título: "Encuentra tu espacio"; subtítulo: "El lugar ideal está cerca de ti."
  - Buscador: "Busca por nombre o edificio"
  - Filtros de tipo: "Salas de estudio", "Laboratorios de informática", "Canchas", "Audiovisuales"
  - Filtros de fecha y hora: "Mar, 20 oct", "10:00-12:00"
  - "12 salas de estudio" y "Disponibles primero"
  - Tarjeta: "Libre de 10:00 a 12:00", "Sala Colaborativa 04", "Biblioteca Udla Park", "6 personas · Wifi y pizarra", "Ver sala"
  - Tarjeta: "Libre de 09:00 a 13:00", "Sala de Estudio 02", "Biblioteca Udla Park", "4 personas · Wifi y pizarra", "Ver sala"
  - Enlace inferior: "Ver espacios en el mapa"
- **Qué pasa al tocar cada botón:**
  - Los chips de tipo y los filtros de fecha y hora actualizan la lista.
  - "Ver sala" (o la tarjeta) lleva a la pantalla 3.
  - El corazón de la tarjeta guarda el espacio como favorito.
  - "Ver espacios en el mapa" muestra los espacios en un mapa.

### Pantalla 3: Detalle del espacio

![Detalle del espacio](figma/03-detalle.png)

- **Para qué sirve:** ver las características del espacio, elegir fecha y hora y confirmar la reserva.
- **Textos exactos:**
  - "SALAS DE ESTUDIO", "Sin costo"
  - "Sala Colaborativa 04", "Biblioteca Udla Park"
  - Descripción: "Luz natural y todo lo que tu equipo necesita para dar forma a su próximo proyecto."
  - Características: "Hasta 6 personas", "WiFi Para Estudiantes", "Pizarra", "Enchufes en mesa"
  - "Elige tu fecha", "Octubre 2026", días "LUN 19", "MAR 20", "MIÉ 21", "JUE 22", "VIE 23"
  - "¿A qué hora vienes?", "Bloques de 1 h"; horas "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"
  - Leyenda: "Disponible", "Seleccionado", "Ocupado"
  - Resumen: "Mar, 20 oct · 10:00-12:00", "2 horas seleccionadas · Hasta 6 personas"
  - Nota: "Máximo 4 h al día. Puedes cancelar hasta 30 minutos antes."
  - Botón: "Confirmar Reserva"
- **Qué pasa al tocar cada botón:**
  - Tocar un día cambia la fecha.
  - Tocar una hora libre la selecciona o la quita; las horas "Ocupado" no responden.
  - La flecha "←" vuelve a la pantalla 2.
  - "Confirmar Reserva" lleva a la pantalla 4.

### Pantalla 4: Revisión y confirmación

![Revisión y confirmación](figma/04-confirmacion.png)

- **Para qué sirve:** confirmar que la reserva quedó hecha y mostrar su resumen y código.
- **Textos exactos:**
  - Título: "Revisión y confirmación"; pasos: "Espacio", "Horario", "Reserva"
  - "¡Tu espacio te espera!", "Reserva confirmada. Te enviamos los detalles a tu correo universitario."
  - "SALAS DE ESTUDIO", "Sala Colaborativa 04", "Biblioteca Udla Park"
  - "Fecha: Martes, 20 de octubre de 2026"; "Horario: 10:00-12:00 · 2 horas"; "Asistentes: 5 personas · Capacidad máxima: 6"; "A nombre de: Lucía Martínez · Estudiante"
  - "CÓDIGO DE RESERVA: CN-2048", "Confirmada"
  - "Nos vemos en la biblioteca": "Llega 5 minutos antes y lleva listo tu código de reserva. Puedes cancelar hasta las 09:30 del 20 oct."
  - Enlace: "Añadir a mi calendario"
  - Botón: "Ver mis reservas"
- **Qué pasa al tocar cada botón:**
  - "Ver mis reservas" lleva a la pantalla 5.
  - "Añadir a mi calendario" agrega la reserva al calendario del usuario.
  - La flecha "←" vuelve a la pantalla 3.

### Pantalla 5: Mis reservas

![Mis reservas](figma/05-mis-reservas.png)

- **Para qué sirve:** ver las reservas próximas y el historial, y volver a reservar un espacio.
- **Textos exactos:**
  - Título: "Mis reservas"; subtítulo: "Tus planes, en un solo lugar."
  - Pestañas: "Todas", "Próximas", "Historial"
  - "Lo que viene", "2 reservas"
  - "Mañana · Mar, 20 oct 2026", "Confirmada", "Salas de estudio", "Sala Colaborativa 04", "Biblioteca Udla Park", "10:00-12:00 · 4 personas", "Reserva CN-2048", "Ver reserva"
  - "Jue, 22 oct · 17:00-18:00", "Confirmada", "Canchas", "Cancha Polideportiva 02", "Zona Deportiva · CN-2056"
  - "Ya estuviste aquí", "Ver historial"
  - "Audiovisuales", "Estudio Audiovisual 01", "12 oct 2026 · 15:00-17:00", "Completada", "Volver a reservar"
  - "Laboratorios de informática", "Laboratorio de Informática 03", "8 oct 2026 · 08:00-11:00", "Completada", "Volver a reservar"
  - Nota: "Si cambian tus planes, cancela y deja el espacio a alguien más."
- **Qué pasa al tocar cada botón:**
  - Las pestañas filtran la lista (todas, próximas, historial).
  - "Ver reserva" abre el detalle de esa reserva.
  - "Volver a reservar" lleva a la pantalla 3 del mismo espacio, con la misma hora.
  - "Ver historial" muestra las reservas completadas.

## Pantallas emergentes

Ventanas que se abren encima de una pantalla del flujo principal. Se cierran con su botón "Cerrar" o "Volver" y vuelven a la pantalla desde la que se abrieron.

### Emergente 1: Mi perfil

![Mi perfil](figma/06-perfil.png)

- **Se abre desde:** el ícono "Perfil" de la barra inferior y las iniciales "LM" del encabezado de Inicio.
- **Para qué sirve:** mostrar los datos del usuario y dar acceso rápido a sus reservas.
- **Textos exactos:**
  - Título: "Mi perfil"
  - "Lucía Martínez", "Estudiante", "Campus Udla Park"
  - "Tus espacios y tus reservas universitarias, en un solo lugar."
  - Botones: "Ver mis reservas", "Volver"
- **Qué pasa al tocar cada botón:**
  - "Ver mis reservas" cierra la ventana y lleva a la pantalla 5.
  - "Volver" cierra la ventana.

### Emergente 2: Tu reserva

![Tu reserva](figma/07-info-reserva.png)

- **Se abre desde:** el botón "Ver reserva" de una reserva en "Mis reservas" (pantalla 5).
- **Para qué sirve:** ver el detalle de una reserva y poder cancelarla.
- **Textos exactos:**
  - Título: "Tu reserva"
  - "Estudio Audiovisual 01", "Martes, 20 oct · 10:00–12:00"
  - "Confirmada · CN-2048", "A nombre de Lucía Martínez", "Llega 5 minutos antes."
  - Botones: "Ver el espacio", "Cancelar esta reserva", "Volver a mis reservas"
- **Qué pasa al tocar cada botón:**
  - "Ver el espacio" lleva a la pantalla 3 de ese espacio.
  - "Cancelar esta reserva" cancela la reserva y la quita de "Lo que viene" en la pantalla 5.
  - "Volver a mis reservas" cierra la ventana.

### Emergente 3: Explora por categoría

![Explora por categoría](figma/08-filtros.png)

- **Se abre desde:** el ícono de filtros de Explorar espacios (pantalla 2).
- **Para qué sirve:** elegir el tipo de espacio que se quiere ver.
- **Textos exactos:**
  - Título: "Explora por categoría"
  - "Campus Udla Park · Reserva sin coste"
  - Opciones: "Salas de estudio", "Laboratorios de informática", "Canchas", "Audiovisuales"
  - Botón: "Cerrar"
- **Qué pasa al tocar cada botón:**
  - Cada categoría cierra la ventana y filtra la lista de la pantalla 2 por ese tipo.
  - "Cerrar" cierra la ventana sin cambiar nada.

### Emergente 4: Buscar un espacio

![Buscar un espacio](figma/09-buscar.png)

- **Se abre desde:** el buscador "Busca por nombre o edificio" de Explorar espacios (pantalla 2).
- **Para qué sirve:** elegir una sugerencia de espacio para ver su disponibilidad.
- **Textos exactos:**
  - Título: "Buscar un espacio"
  - "Elige una sugerencia para ver su disponibilidad."
  - Opciones: "Sala Colaborativa 04", "Sala de Estudio 02", "Laboratorio de Informática 03", "Cancha Polideportiva 02", "Estudio Audiovisual 01"
  - Botón: "Cerrar"
- **Qué pasa al tocar cada botón:**
  - Cada sugerencia cierra la ventana y lleva a la pantalla 3 de ese espacio.
  - "Cerrar" cierra la ventana.

## Cambios del P2 respecto a la interfaz original

No se realizaron cambios al prototipo de Figma. Las encuestas, entrevistas y tareas de prueba del P2 mostraron que el diseño cumple las necesidades de los usuarios (detalle en `docs/02-investigacion.md`).
