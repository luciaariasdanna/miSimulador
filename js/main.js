// ==================== CLASE TURNO ====================
// Molde para crear cada turno del salón de uñas.
class Turno {
    // Propiedad de la clase: cuenta los turnos creados
    static ultimoId = 0;

    constructor(clienta, servicio, precio, duracion) {
        Turno.ultimoId++; // cada turno nuevo suma 1 al contador
        this.id = Turno.ultimoId;
        this.clienta = clienta;
        this.servicio = servicio;
        this.precio = precio;
        this.duracion = duracion; // en minutos
        this.atendida = false; // todo turno empieza sin atender
    }

    // Marca el turno como atendido
    atender() {
        this.atendida = true;
    }

    // Descuenta un porcentaje del precio del turno
    aplicarDescuento(porcentaje) {
        this.precio = this.precio - (this.precio * porcentaje / 100);
    }
}

// ==================== DATOS INICIALES ====================
// Servicios que ofrece el salón
const servicios = [
    { nombre: "Esmaltado semipermanente", precio: 15000, duracion: 60 },
    { nombre: "Kapping", precio: 18000, duracion: 90 },
    { nombre: "SoftGel", precio: 22000, duracion: 120 }
];

// Instancias de la clase Turno creadas con new
const turno1 = new Turno("Sofía", servicios[0].nombre, servicios[0].precio, servicios[0].duracion);
const turno2 = new Turno("Valentina", servicios[1].nombre, servicios[1].precio, servicios[1].duracion);
const turno3 = new Turno("Camila", servicios[2].nombre, servicios[2].precio, servicios[2].duracion);
const turno4 = new Turno("Martina", servicios[0].nombre, servicios[0].precio, servicios[0].duracion);
const turno5 = new Turno("Lucía", servicios[1].nombre, servicios[1].precio, servicios[1].duracion);

// Camila es clienta frecuente y tiene 10% de descuento
turno3.aplicarDescuento(10);

// Array con la fila de turnos
const turnosDelDia = [turno1, turno2, turno3, turno4, turno5];

// Array con los turnos que ya fueron atendidos
const turnosAtendidos = [];

// Guarda el id del último turno agregado para resaltarlo en pantalla
let idResaltado = 0;

// ==================== SELECCIÓN DE ELEMENTOS DEL DOM ====================
const inputNombre = document.getElementById("input-nombre");
const selectServicio = document.getElementById("select-servicio");
const checkPrioridad = document.getElementById("check-prioridad");
const btnAgregar = document.getElementById("btn-agregar");
const inputBuscar = document.getElementById("input-buscar");
const contenedorTurnos = document.getElementById("contenedor-turnos");
const contenedorAtendidas = document.getElementById("contenedor-atendidas");
const divMensaje = document.querySelector("#mensaje");
const divResumen = document.querySelector("#resumen");

// ==================== FUNCIONES DE RENDERIZADO ====================
// Carga las opciones del select a partir del array de servicios
function renderServicios() {
    selectServicio.innerHTML = "";
    servicios.forEach((servicio, indice) => {
        selectServicio.innerHTML += `<option value="${indice}">${servicio.nombre} - ${servicio.duracion} min ($${servicio.precio})</option>`;
    });
}

// Vacía el contenedor y muestra en pantalla cada turno de la lista recibida
function renderTurnos(lista) {
    contenedorTurnos.innerHTML = "";

    if (lista.length === 0) {
        contenedorTurnos.innerHTML = `<p class="vacio">No hay turnos para mostrar.</p>`;
        return;
    }

    lista.forEach((turno) => {
        const posicion = turnosDelDia.indexOf(turno) + 1;
        const claseExtra = turno.id === idResaltado ? "turno nuevo" : "turno";
        contenedorTurnos.innerHTML += `
            <div class="${claseExtra}">
                <span class="numero">${posicion}</span>
                <div class="datos">
                    <h3>${turno.clienta}</h3>
                    <p>${turno.servicio} · ${turno.duracion} min</p>
                    <p class="precio">$${turno.precio}</p>
                </div>
                <div class="acciones">
                    <button type="button" id="atender-${turno.id}" class="btn btn-atender">Atender</button>
                    <button type="button" id="eliminar-${turno.id}" class="btn btn-eliminar">Eliminar</button>
                </div>
            </div>`;
    });

    // Una vez que los turnos se muestran en pantalla, se le asigna el evento click a los botones de cada turno
    lista.forEach((turno) => {
        const btnAtender = document.getElementById(`atender-${turno.id}`);
        const btnEliminar = document.getElementById(`eliminar-${turno.id}`);
        btnAtender.addEventListener("click", () => atenderClienta(turno.id));
        btnEliminar.addEventListener("click", () => eliminarTurno(turno.id));
    });
}

// Muestra en pantalla la lista de clientas que ya fueron atendidas
function renderAtendidas() {
    contenedorAtendidas.innerHTML = "";

    if (turnosAtendidos.length === 0) {
        contenedorAtendidas.innerHTML = `<p class="vacio">Todavía no se atendió a ninguna clienta.</p>`;
        return;
    }

    turnosAtendidos.forEach((turno) => {
        contenedorAtendidas.innerHTML += `
            <div class="turno atendida">
                <div class="datos">
                    <h3>${turno.clienta}</h3>
                    <p>${turno.servicio} · cobrado $${turno.precio}</p>
                </div>
            </div>`;
    });
}

// Muestra cantidades, tiempo de espera y lo recaudado
function renderResumen() {
    // reduce: suma minutos y precios de la fila, y lo cobrado a las atendidas
    const minutosTotales = turnosDelDia.reduce((acumulado, turno) => acumulado + turno.duracion, 0);
    const totalACobrar = turnosDelDia.reduce((acumulado, turno) => acumulado + turno.precio, 0);
    const totalRecaudado = turnosAtendidos.reduce((acumulado, turno) => acumulado + turno.precio, 0);

    // Array con los datos del resumen: un objeto por cada cajita
    const datosResumen = [
        { titulo: "En espera", valor: turnosDelDia.length },
        { titulo: "Tiempo de espera", valor: `${minutosTotales} min` },
        { titulo: "A cobrar", valor: `$${totalACobrar}` },
        { titulo: "Atendidas", valor: turnosAtendidos.length },
        { titulo: "Recaudado", valor: `$${totalRecaudado}` }
    ];

    divResumen.innerHTML = "";

    // forEach: crea un div por cada dato y lo agrega al resumen con appendChild
    datosResumen.forEach((dato) => {
        const cajita = document.createElement("div");
        cajita.className = dato.titulo === "Recaudado" ? "dato destacado" : "dato";
        cajita.innerHTML = `<span>${dato.titulo}</span><strong>${dato.valor}</strong>`;
        divResumen.appendChild(cajita);
    });
}

// Vuelve a mostrar todo en pantalla respetando lo que haya escrito en el buscador
function actualizarVista() {
    const textoBuscado = inputBuscar.value.trim().toLowerCase();
    // filter: se queda con las clientas cuyo nombre contiene el texto buscado
    const turnosFiltrados = turnosDelDia.filter((turno) => turno.clienta.toLowerCase().includes(textoBuscado));
    renderTurnos(turnosFiltrados);
    renderAtendidas();
    renderResumen();
}

// Muestra un mensaje en pantalla; el tipo define el color (exito, aviso o error)
function mostrarMensaje(texto, tipo) {
    divMensaje.innerText = texto;
    divMensaje.className = `mensaje ${tipo}`;
}

// ==================== FUNCIONES DEL SIMULADOR ====================
// Toma los datos del formulario, crea un Turno y lo suma a la fila
function agregarTurno() {
    const nombre = inputNombre.value.trim();

    if (nombre === "") {
        mostrarMensaje("⚠️ Escribí el nombre de la clienta.", "error");
        inputNombre.focus();
        return;
    }

    const servicio = servicios[selectServicio.value];
    const nuevoTurno = new Turno(nombre, servicio.nombre, servicio.precio, servicio.duracion);

    // some: avisa si la clienta ya tiene un turno en la fila
    const yaTieneTurno = turnosDelDia.some((turno) => turno.clienta.toLowerCase() === nombre.toLowerCase());

    if (checkPrioridad.checked) {
        turnosDelDia.unshift(nuevoTurno);
        mostrarMensaje(`⭐ ${nombre} fue agregada con prioridad: es la próxima en ser atendida.`, "exito");
    } else {
        turnosDelDia.push(nuevoTurno);
        mostrarMensaje(`✅ ${nombre} tiene el turno N° ${turnosDelDia.length}.`, "exito");
    }

    if (yaTieneTurno) {
        mostrarMensaje(`⚠️ Turno agregado, pero ojo: ${nombre} ya tenía otro turno en la fila.`, "aviso");
    }

    idResaltado = nuevoTurno.id;

    // Se limpia el formulario para cargar otro turno
    inputNombre.value = "";
    checkPrioridad.checked = false;
    inputNombre.focus();

    actualizarVista();
}

// Saca el turno de la fila, lo marca como atendido y lo pasa a atendidas
function atenderClienta(id) {
    // find: busca el turno con ese id
    const turno = turnosDelDia.find((turno) => turno.id === id);
    const posicion = turnosDelDia.indexOf(turno);
    turnosDelDia.splice(posicion, 1);
    turno.atender();
    turnosAtendidos.push(turno);
    idResaltado = 0;
    mostrarMensaje(`💅 ${turno.clienta} pasa a ser atendida. A cobrar: $${turno.precio}.`, "exito");
    actualizarVista();
}

// Elimina (cancela) el turno de la fila
function eliminarTurno(id) {
    const turno = turnosDelDia.find((turno) => turno.id === id);
    const posicion = turnosDelDia.indexOf(turno);
    turnosDelDia.splice(posicion, 1);
    idResaltado = 0;
    mostrarMensaje(`🗑️ Se canceló el turno de ${turno.clienta}.`, "error");
    actualizarVista();
}

// ==================== EVENTOS ====================
// Click en el botón agregar
btnAgregar.addEventListener("click", agregarTurno);

// Tecla Enter dentro del input de nombre también agrega el turno
inputNombre.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        agregarTurno();
    }
});

// Cada tecla que se suelta en el buscador filtra la lista
inputBuscar.addEventListener("keyup", () => {
    idResaltado = 0;
    actualizarVista();
});

// ==================== INICIO ====================
renderServicios();
actualizarVista();
