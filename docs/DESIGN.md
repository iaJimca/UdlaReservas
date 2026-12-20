---
version: alpha
name: UdlaReservas
description: "Clara, rápida y tranquila: una interfaz limpia, con un solo botón rojo por pantalla, para estudiantes con prisa entre clases."
colors:
  primary: "#c01818"
  primary-pressed: "#8c0303"
  on-primary: "#ffffff"
  surface: "#ffffff"
  surface-alt: "#f7f8fc"
  on-surface: "#202335"
  on-surface-muted: "#636a7e"
  line: "#e6e8f0"
  success: "#2e7d32"
  error: "#c62828"
  focus: "#1565c0"
  frame: "#222222"
  backdrop: "#e6e6e6"
typography:
  title:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.3
rounded:
  sm: 8px
  md: 16px
  frame: 44px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  page: 20px
  touch-target: 44px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
  button-secondary:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.line}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 48px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
  phone-frame:
    backgroundColor: "{colors.backdrop}"
    borderColor: "{colors.frame}"
    rounded: "{rounded.frame}"
    width: 390px
    height: 844px
    border: 12px
---

# DESIGN.md

Sistema visual de la app, en el formato [DESIGN.md](https://github.com/google-labs-code/design.md). El agente lo lee antes de escribir CSS. Los valores del encabezado son los normativos y deben coincidir con `css/tokens.css`.

Los colores salen de las capturas del Figma de UdlaReservas (`docs/figma/`). Los valores de `success`, `error`, `focus`, `frame` y `backdrop` no están en el Figma y se conservaron de la plantilla.

## Overview

UdlaReservas debe sentirse clara, rápida y tranquila. Está pensada para estudiantes como Daniel, de 21 años, que consultan desde el celular durante breves pausas entre clases y no quieren aprender un procedimiento complicado. Por eso cada pantalla tiene pocos elementos, textos cortos, botones reconocibles y una sola acción principal bien visible. La respuesta a cada acción debe ser inmediata y evidente.

## Colors

- `primary` (#c01818): la marca y la acción principal. Solo para el botón principal de cada pantalla, el ícono de la app y el estado "Seleccionado" de fechas y horas.
- `primary-pressed` (#8c0303): el botón principal mientras se presiona.
- `surface-alt` (#f7f8fc): fondo de la pantalla y de los botones secundarios.
- `surface` (#ffffff): tarjetas, campos de texto y ventanas emergentes.
- `on-surface` (#202335): títulos, etiquetas y texto principal.
- `on-surface-muted` (#636a7e): subtítulos, descripciones y texto de ejemplo de los campos.
- `line` (#e6e8f0): bordes de campos y separadores.
- `success`: reserva "Confirmada" y horarios "Disponible".
- `error`: mensajes de error, siempre con texto además del color.

Contraste de texto (mínimo 4,5:1, verificar en [WebAIM](https://webaim.org/resources/contrastchecker/)): texto blanco sobre `primary` es de unos 6:1 y `on-surface-muted` sobre `surface-alt` es de unos 5:1. El gris más claro del subtítulo del login (#72788c) queda cerca de 4,1:1, por eso se usa `on-surface-muted` en su lugar.

## Typography

Inter, que es la tipografía que usa el Figma. El agente la carga desde Google Fonts en `index.html` y usa Arial como respaldo.

- **Título de pantalla:** 24 px, negrita (700).
- **Cuerpo:** 16 px, normal (400).
- **Etiquetas y botones:** 16 px, negrita (700).
- No usar nada menor de 16 px. El modo de accesibilidad cognitiva (lectura fácil) puede agrandar todo a 20 px.

## Layout

Celular primero (390 px de ancho), una columna, con un margen lateral de 20 px (`spacing.page`) y una barra de navegación inferior con Inicio, Explorar, Mis reservas y Perfil.

**Vista:** `celular`. El Figma es solo de teléfono, así que no se diseña versión de escritorio: en el computador la app se ve dentro de un marco de celular (`phone-frame`). Se activa con `data-vista="celular"` en la etiqueta `<html>` de `index.html`.

## Components

- **Botón principal:** fondo `primary`, texto blanco en negrita, ancho completo, 48 px de alto, esquinas de 16 px. Presionado: fondo `primary-pressed`. Desactivado: gris claro con texto gris, sin respuesta al tocar.
- **Botón secundario:** fondo `surface-alt`, texto `on-surface` en negrita, mismo tamaño que el principal ("Volver", "Cerrar", "Ver el espacio").
- **Campo de texto:** fondo blanco, borde `line`, esquinas de 16 px, 48 px de alto, etiqueta encima en negrita y texto de ejemplo en `on-surface-muted`. En error: borde `error` y mensaje debajo.
- **Tarjeta de espacio:** fondo blanco, esquinas de 16 px, foto, nombre, ubicación y datos del espacio.
- **Ventana emergente:** tarjeta blanca con título, texto corto y botones apilados de ancho completo.
- **Horarios:**
