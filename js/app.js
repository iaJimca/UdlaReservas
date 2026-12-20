/* Navegación entre pantallas.
   Cada pantalla del Figma es una <section data-pantalla="nombre"> en index.html.
   Para ir a una pantalla: un enlace <a href="#/nombre"> o, desde código, irA('nombre').
   La primera <section> es la pantalla de inicio. */

function pantallas() {
  return Array.from(document.querySelectorAll('section[data-pantalla]'));
}

// Lee el nombre de la pantalla desde la URL (#/nombre).
function pantallaDeLaUrl() {
  const nombre = location.hash.replace(/^#\/?/, '');
  const sesion = Datos.leer('sesion', null);
  if (!sesion) {
    return 'inicio-sesion';
  }
  if (nombre === 'inicio-sesion') {
    return 'inicio';
  }
  const existe = pantallas().some(function (s) { return s.dataset.pantalla === nombre; });
  return existe ? nombre : pantallas()[0].dataset.pantalla;
}

// Muestra una pantalla y oculta las demás. Lleva el foco al título para lectores de pantalla.
function mostrar(nombre) {
  pantallas().forEach(function (s) {
    s.classList.toggle('activa', s.dataset.pantalla === nombre);
  });
  const titulo = document.querySelector('section[data-pantalla="' + nombre + '"] h2');
  if (titulo) {
    titulo.tabIndex = -1;
    titulo.focus();
  }
  window.scrollTo(0, 0);
  document.body.scrollTop = 0; // en la vista solo celular, el que se desplaza es el marco (body)
}

function irA(nombre) {
  location.hash = '#/' + nombre;
}

window.addEventListener('hashchange', function () { mostrar(pantallaDeLaUrl()); });
document.addEventListener('DOMContentLoaded', function () {
  const formulario = document.getElementById('formulario-sesion');
  const correo = document.getElementById('correo');
  const contrasena = document.getElementById('contrasena');
  const error = document.getElementById('error-sesion');

  // HU-11 valida solo datos simulados; no guarda la contraseña.
  if (formulario) {
    formulario.addEventListener('submit', function (evento) {
      evento.preventDefault();
      const correoValido = correo.checkValidity()
        && correo.value.trim().toLowerCase().endsWith('@udla.edu.ec');
      const contrasenaValida = contrasena.value.trim().length > 0;

      correo.classList.toggle('invalido', !correoValido);
      contrasena.classList.toggle('invalido', !contrasenaValida);
      correo.setAttribute('aria-invalid', (!correoValido).toString());
      contrasena.setAttribute('aria-invalid', (!contrasenaValida).toString());

      if (!correoValido || !contrasenaValida) {
        error.textContent = 'Correo o contraseña incorrectos. Revisa tus datos e inténtalo de nuevo.';
        error.hidden = false;
        return;
      }

      error.hidden = true;
      Datos.guardar('sesion', {
        nombre: 'Lucía Martínez',
        rol: 'Estudiante',
        campus: 'Campus Udla Park'
      });
      contrasena.value = '';
      irA('inicio');
    });
  }

  mostrar(pantallaDeLaUrl());
});
