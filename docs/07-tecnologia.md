# 07. Tecnología

Pueden construir con la plantilla (HTML, CSS y JavaScript sin build, publicada en GitHub Pages) o con otra tecnología con la que se sientan más cómodos. Elijan lo que elijan, este archivo lo explica para que otra persona, o un agente de IA, pueda seguir el proyecto.

La plantilla del curso.

## Qué usamos y por qué

- **Tecnología:** la plantilla del curso: HTML, CSS y JavaScript puros, sin framework y sin paso de compilación (build).
- **Herramienta de IA:** GitHub Copilot (modo Agent) dentro de VS Code.
- **Dónde se publica:** GitHub Pages, en https://iajimca.github.io/UdlaReservas/
- **Por qué la elegimos:** la plantilla no necesita instalar nada más que VS Code y git, funciona igual en el laboratorio y en casa, y cada commit a `main` se publica solo.
- **Ventaja que encontramos:** ver los cambios al instante con Live Server.
- **Limitación actual:** no hay servidor y la disponibilidad es simulada. Por ahora, el código guarda la sesión en el navegador; el registro de reservas, el calendario y los recordatorios todavía no están implementados. Con esta arquitectura no se envían notificaciones cuando la app está cerrada.

## Cómo se ejecuta

1. Clonar el repositorio con GitHub Desktop (File → Clone repository) y abrir la carpeta en VS Code.
2. Abrir la app de una de estas dos formas:
   - Doble clic en `index.html`, que se abre en el navegador.
   - Con la extensión Live Server: clic derecho en `index.html` → Open with Live Server.
3. No hay nada que instalar con `npm`. En un computador la app se ve centrada dentro de un marco de celular de 390 × 844 (`data-vista="celular"` en `index.html`); en un celular ocupa toda la pantalla.
4. Para entrar, usar un correo con el dominio institucional y cualquier contraseña no vacía. El inicio de sesión es simulado y entra como el usuario de ejemplo Lucía Martínez.

## Cómo se publica

- **Dónde está publicada:** GitHub Pages, desde la rama `main` y la carpeta raíz (`/(root)`), en https://iajimca.github.io/UdlaReservas/
- **Cómo se publica un cambio:**
  1. Guardar los cambios en VS Code.
  2. En Source Control escribir el mensaje del commit con el id de la historia (por ejemplo, `HU-03: horarios ocupados atenuados`).
  3. Pulsar Commit y luego Sync.
  4. Esperar 1 o 2 minutos y recargar la URL. Cada commit a `main` se publica solo.
- **Si sale 404:** esperar otro minuto y revisar que `index.html` esté en la raíz del repositorio, con ese nombre y en minúsculas.

## Qué tendría que saber otra persona para seguir

- **Dónde está cada parte:**
  - `index.html`: la estructura de la app y sus pantallas.
  - `css/`: estilos; `css/tokens.css` guarda los colores, la tipografía y el espaciado que salen de Figma (`docs/DESIGN.md`).
  - `js/app.js`: navegación, inicio de sesión simulado y filtros actuales.
  - `js/datos.js`: funciones genéricas para leer, guardar y borrar datos en `localStorage`.
  - El guardado de reservas, el calendario y los recordatorios quedan pendientes.
  - `manifest.json` e `img/`: nombre e ícono para instalar la app en el celular.
  - `docs/`: la documentación del proyecto; `docs/figma/` tiene las capturas de las pantallas.
- **Cómo se guardan los datos:** la sesión del usuario de ejemplo se guarda en `localStorage` con la clave `udlareservas:sesion`. Aunque `js/datos.js` permite guardar otras claves, el código actual todavía no guarda reservas ni usa `udlareservas:reservas`. La contraseña no se guarda.
- **Datos simulados:** la lista de espacios y sus horarios ocupados son datos de ejemplo escritos en el código, no vienen de Udla+.
- **Para empezar de cero:** borrar los datos del sitio en el navegador (herramientas de desarrollador → Application → Local Storage → Clear).
- **Cosas que no son obvias:** el inicio de sesión no valida contra ningún servidor; solo revisa el formato del correo y que la contraseña no esté vacía.
