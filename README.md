# Tus Turnos - Salón de uñas

Simulador de turnos pensado para cualquier salón de uñas. Tiene dos páginas: en una, las **clientas** eligen un servicio y reservan su turno; en la otra, la **manicura** organiza su día, atiende los turnos y ve cuánto lleva ganado.

## Ver el proyecto

👉 [Abrir el simulador](https://luciaariasdanna.github.io/miSimulador/)

## Cómo usarlo

### Clientas (`index.html`)

1. Mirá los servicios disponibles, con su precio y duración. Tocá **Reservar** en el que quieras y queda elegido en el formulario.
2. Completá tu nombre, el servicio, la fecha y la hora.
3. Tocá **Agregar turno** y confirmá los datos en la ventana que aparece.
4. Listo: se muestra tu número de turno.

El simulador **no deja reservar** si:
- Falta completar algún campo.
- La fecha ya pasó (el calendario arranca en el día de hoy).
- El horario se superpone con otro turno de ese día, según la duración de cada servicio.

### Manicura (`pages/manicura.html`)

- Elegí el **día** para ver sus turnos, ordenados por hora. Arranca en el día de hoy.
- Los turnos se separan en **Pendientes** y **Atendidos**.
- **Buscar por nombre** filtra las tarjetas del día.
- En cada turno pendiente podés:
  - **Atender**: lo pasa a Atendidos.
  - **Cambiar servicio**: primero elegí el servicio nuevo en el selector y después tocá el botón del turno.
  - **Eliminar**: pide confirmación antes de borrarlo.
- A los 5 segundos aparece un aviso con los turnos pendientes de hoy.
- **Vaciar turnos** borra todos los turnos, con confirmación.
- El **Resumen del día** muestra el total de turnos, cuántos están atendidos y pendientes, los ingresos del día (de los atendidos) y los ingresos estimados (de todos).

## Cómo correrlo en tu compu

El proyecto carga los servicios con `fetch` desde `data/servicios.json`, por eso **no funciona abriendo el `index.html` con doble clic**: el navegador no deja leer archivos locales de esa forma. Hay que abrirlo con un servidor local, por ejemplo la extensión **Live Server** de VS Code:

1. Abrí la carpeta del proyecto en VS Code.
2. Hacé clic derecho en `index.html`.
3. Elegí **Open with Live Server**.

Los turnos se guardan en el `localStorage` del navegador, así que no se pierden al recargar la página.

## Tecnologías

- HTML
- CSS, con media queries para que se adapte a celular y tablet
- JavaScript:
  - Clases (`Turno`)
  - Manipulación del DOM y eventos
  - Funciones de orden superior (`filter`, `map`, `find`, `some`, `reduce`, `sort`, `forEach`)
  - `fetch` con `async`/`await` para cargar los servicios desde un JSON
  - `localStorage` para guardar los turnos
- Librerías:
  - [SweetAlert2](https://sweetalert2.github.io/) para las confirmaciones
  - [Toastify](https://apvarun.github.io/toastify-js/) para las notificaciones

## Estructura de carpetas

```
├── index.html            → página de las clientas
├── README.md
├── assets/
│   └── img/logo.webp
├── css/
│   └── style.css
├── data/
│   └── servicios.json    → servicios con precio y duración
├── js/
│   ├── turno.js          → clase Turno y funciones que usan las dos páginas
│   ├── clientas.js       → lista de servicios y reserva de turnos
│   └── manicura.js       → panel de la manicura y resumen del día
└── pages/
    └── manicura.html     → panel de la manicura
```

## Autora

Lucia Arias D'Anna — Proyecto final del curso de JavaScript.
