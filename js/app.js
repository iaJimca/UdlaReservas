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
  return existe ? nombre : 'inicio';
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

  // Mantiene el detalle sincronizado con el espacio que se abrió desde Explorar.
  document.querySelectorAll('.ver-sala').forEach(function (enlace) {
    enlace.addEventListener('click', function (evento) {
      evento.preventDefault();
      const nombre = enlace.dataset.espacio;
      document.querySelectorAll('[data-detalle-espacio]').forEach(function (detalle) {
        detalle.hidden = detalle.dataset.detalleEspacio !== nombre;
      });
      irA('detalles');
    });
  });

  // HU-04 aplica todos los filtros activos a las tarjetas visibles.
  const tarjetas = Array.from(document.querySelectorAll('.tarjeta-explorar'));
  const chipsTipo = Array.from(document.querySelectorAll('.tipo-filtro'));
  const ventanaCategorias = document.getElementById('ventana-categorias');
  const ventanaBusqueda = document.getElementById('ventana-busqueda');
  const tituloResultados = document.getElementById('titulo-resultados');
  const sinResultados = document.getElementById('sin-resultados');
  const filtroFecha = document.getElementById('filtro-fecha');
  const filtroHora = document.getElementById('filtro-hora');
  let tipoActivo = 'Salas de estudio';
  let busquedaActiva = '';
  let fechaActiva = true;
  let horaActiva = true;

  function actualizarTipo(tipo) {
    tipoActivo = tipo;
    chipsTipo.forEach(function (chip) {
      chip.classList.toggle('activo', chip.dataset.tipo === tipo);
    });
    const ventanaBotones = ventanaCategorias.querySelectorAll('[data-tipo]');
    ventanaBotones.forEach(function (boton) {
      boton.classList.toggle('activo', boton.dataset.tipo === tipo);
    });
    aplicarFiltros();
  }

  function aplicarFiltros() {
    let visibles = 0;
    tarjetas.forEach(function (tarjeta) {
      const coincideTipo = tarjeta.dataset.tipo === tipoActivo;
      const coincideBusqueda = !busquedaActiva
        || tarjeta.dataset.nombre.toLowerCase().includes(busquedaActiva.toLowerCase())
        || 'biblioteca udla park'.includes(busquedaActiva.toLowerCase());
      const coincideFecha = !fechaActiva || tarjeta.dataset.fecha === '2026-10-20';
      const coincideHora = !horaActiva
        || (tarjeta.dataset.inicio <= '10:00' && tarjeta.dataset.fin >= '12:00');
      const visible = coincideTipo && coincideBusqueda && coincideFecha && coincideHora;
      tarjeta.hidden = !visible;
      if (visible) visibles += 1;
    });

    tituloResultados.textContent = visibles + (tipoActivo === 'Salas de estudio'
      ? ' salas de estudio'
      : ' ' + tipoActivo.toLowerCase());
    sinResultados.hidden = visibles !== 0;
  }

  chipsTipo.forEach(function (chip) {
    chip.addEventListener('click', function () { actualizarTipo(chip.dataset.tipo); });
  });

  document.getElementById('abrir-categorias').addEventListener('click', function () {
    ventanaCategorias.hidden = false;
  });
  document.getElementById('abrir-busqueda').addEventListener('click', function () {
    ventanaBusqueda.hidden = false;
  });

  ventanaCategorias.querySelectorAll('[data-tipo]').forEach(function (boton) {
    boton.addEventListener('click', function () {
      actualizarTipo(boton.dataset.tipo);
      ventanaCategorias.hidden = true;
    });
  });
  ventanaBusqueda.querySelectorAll('[data-sugerencia]').forEach(function (boton) {
    boton.addEventListener('click', function () {
      busquedaActiva = boton.dataset.sugerencia;
      ventanaBusqueda.hidden = true;
      aplicarFiltros();
    });
  });
  document.querySelectorAll('[data-cerrar]').forEach(function (boton) {
    boton.addEventListener('click', function () {
      document.getElementById('ventana-' + boton.dataset.cerrar).hidden = true;
    });
  });

  filtroFecha.addEventListener('click', function () {
    fechaActiva = !fechaActiva;
    filtroFecha.setAttribute('aria-pressed', fechaActiva.toString());
    aplicarFiltros();
  });
  filtroHora.addEventListener('click', function () {
    horaActiva = !horaActiva;
    filtroHora.setAttribute('aria-pressed', horaActiva.toString());
    aplicarFiltros();
  });
  document.getElementById('ordenar-disponibles').addEventListener('click', aplicarFiltros);

  mostrar(pantallaDeLaUrl());
});
