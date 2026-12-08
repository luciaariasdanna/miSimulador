let servicios = [];

//Clase Turno
class Turno {
    static id = 0;  //variable estatica para llevar el control del id de los turnos
    //constructor de la clase Turno
    constructor(nombre, servicio, precio, duracion, fecha, hora) {
        this.id = ++Turno.id;
        this.nombre = nombre;
        this.servicio = servicio;
        this.precio = precio;
        this.duracion = duracion;
        this.fecha = fecha;
        this.hora = hora;
        this.atendida = false;  //el turno inicia como no atendido
    }

    //metodo para marcar el turno como atendido
    atender() {
        this.atendida = true;
    }
    cambiarServicio(nuevoServicio) {
        this.servicio = nuevoServicio.text;
        this.precio = nuevoServicio.precio;
        this.duracion = nuevoServicio.duracion;
    }
}

//array de turnos
let turnos = JSON.parse(localStorage.getItem("turnos")) ?? [];

//realizo un mapeo del array de turnos para que cada turno sea una instancia de la clase Turno
turnos = turnos.map(turno => {
    let nuevoTurno = new Turno(turno.nombre, turno.servicio, turno.precio, turno.duracion, turno.fecha, turno.hora);
    nuevoTurno.id = turno.id;
    nuevoTurno.atendida = turno.atendida;
    return nuevoTurno;
});

//actualizo el id estatico de la clase Turno para que no se repitan los ids
Turno.id = Math.max(...turnos.map(turno => turno.id), 0);  

//funcion para guardar turnos en localStorage
function guardarTurnos () {
    localStorage.setItem("turnos", JSON.stringify(turnos));
    mostrarPendientes();
}

//Seleccion y creacion de elementos del DOM
let nombreInput = document.getElementById("nombre");
let servicioSelect = document.getElementById("servicio");
let formulario = document.getElementById("formulario");
let fechaInput = document.getElementById("fecha");
let horaInput = document.getElementById("hora");
let turnosDiv = document.getElementById("turnos");
let mensajesP = document.getElementById("mensajes");
let cargaP = document.getElementById("carga");
let avisoP = document.getElementById("aviso");
let vipCheckbox = document.getElementById("vip");
let buscadorInput = document.getElementById("buscador");
let resumenP = document.getElementById("resumen");
let listaServiciosDiv = document.getElementById("lista-servicios");

//notificacion con toastify
function notificar(texto, color) {
    Toastify({
        text: texto,
        duration: 3000,
        style: {background: color},
    }).showToast();
}

//fecha de hoy para el input de fecha
const hoy = new Date().toLocaleDateString("sv-SE"); // Formato AAAA-MM-DD 
fechaInput.min = hoy; // establece la fecha mínima como "hoy", no deja agendar para fechas anteriores

//Muestra los turnos en el DOM
function mostrarTurnos (lista) {
    turnosDiv.innerHTML = "";
    for (const turno of lista) {
        const { id, nombre, servicio, precio, duracion, atendida, fecha, hora } = turno;
        //Creacion de elementos para cada turno
        let turnoDiv = document.createElement("div");
        //botones para eliminar, atender y cambiar el turno
        let eliminarBtn = document.createElement("button");
        let atenderBtn = document.createElement("button");
        let cambiarBtn = document.createElement("button");

        //Eventos de los botones
        eliminarBtn.onclick = () => {
            swal.fire({
                title: "¿Eliminar turno?",
                text: "Una vez eliminado, no podrás recuperar este turno.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Sí, eliminar",
                cancelButtonText: "Cancelar"
            }).then((result) => {
                if (result.isConfirmed) {
                    let index = turnos.indexOf(turno);
                    if (index > -1) {
                        turnos.splice(index, 1);
                        guardarTurnos();
                        mostrarTurnosFiltrados();
                    }
                    notificar("Turno eliminado para: " + turno.nombre + ".\n Para servicio de: " + turno.servicio + ". \n Precio: $" + turno.precio + ".", "red");
                }
            });
            
        };

        atenderBtn.onclick = () => {
            turno.atender();
            notificar("Turno atendido para: " + turno.nombre + ".\n Para servicio de: " + turno.servicio + ".\n Precio: $" + turno.precio + ".", "green");
            guardarTurnos();
            mostrarTurnosFiltrados();
            
        };

        cambiarBtn.onclick = () => {
            if (servicioSelect.value === "") {
                notificar("Por favor, seleccione un nuevo servicio para cambiar el turno.", "orange");
                return;
            }

            let servicioCambiado = servicios.find((servicio) => servicio.value === servicioSelect.value);
            turno.cambiarServicio(servicioCambiado);
            guardarTurnos();
            mostrarTurnosFiltrados();

            notificar("Turno cambiado para: " + turno.nombre + ".\n Para servicio de: " + turno.servicio + ". \n Duracion estimada: " + turno.duracion + " minutos. \n Precio: $" + turno.precio + ".", "green");
            servicioSelect.value = "";
        };
        //Contenido del turno
        turnoDiv.innerHTML = `
            <span class="id">N° Turno: ${id}</span>
            <h3 class="nombre"></h3>
            <p class="servicio">Servicio: ${servicio}</p>
            <p class="precio">Precio: $${precio}</p>
            <p class="duracion">Duración: ${duracion} minutos</p>
            <p class="atendido">Estado: ${atendida ? "Atendida/o" : "En espera"}</p>
            <p class="fecha">Fecha: ${fecha ?? "Sin Fecha"} - Hora: ${hora ?? "Sin Hora"}</p>
        `;

        turnoDiv.querySelector(".nombre").innerText = "Nombre: " + nombre;

        //Texto de los botones
        eliminarBtn.innerText = "Eliminar";
        atenderBtn.innerText = "Atender";
        cambiarBtn.innerText = "Cambiar Servicio";
        eliminarBtn.disabled = atendida; //deshabilito el boton de eliminar si el turno ya fue atendido
        atenderBtn.disabled = atendida; //deshabilito el boton de atender si el turno ya fue atendido
        cambiarBtn.disabled = atendida; //deshabilito el boton de cambiar si el turno ya fue atendido

        //Agrego los elementos al DOM
        turnosDiv.appendChild(turnoDiv);
        turnoDiv.appendChild(eliminarBtn);
        turnoDiv.appendChild(atenderBtn);
        turnoDiv.appendChild(cambiarBtn);
    }
    mostrarResumen();
}

//Muestra un resumen de los turnos en el DOM
function mostrarResumen() {
    let totalTurnos = turnos.length;
    let totalAtendidos = turnos.filter((turno) => turno.atendida).length;
    let totalPendientes = totalTurnos - totalAtendidos;
    let ingresosEstimados = turnos.reduce((total, turno) => total + turno.precio, 0);
    let ingresosAtendidos = turnos.filter((turno) => turno.atendida && turno.fecha === hoy).reduce((total, turno) => total + turno.precio, 0);

    resumenP.innerText = "Resumen: \n" + totalTurnos + " turnos en total, \n" + totalAtendidos + " atendidos y " + totalPendientes + " pendientes.\nIngresos del dia: $" + ingresosAtendidos + ".\nIngresos estimados: $" + ingresosEstimados + ".";
}

function mostrarTurnosFiltrados() {
    let busqueda = buscadorInput.value.toLowerCase();
    let turnosFiltrados = turnos.filter((turno) => turno.nombre.toLowerCase().includes(busqueda));
    mostrarTurnos(turnosFiltrados);
    return turnosFiltrados;
}

async function cargarServicios() {
    cargaP.innerText = "Cargando servicios...";
    try {
        const response = await fetch("./data/servicios.json");
        if (!response.ok) {
            throw new Error("Error al cargar los servicios");
        }
        const data = await response.json();
        servicios = data;
        //lleno el select de servicios con los datos del json
        servicios.forEach((servicio) => {
            let option = document.createElement("option");
            option.value = servicio.value;
            option.text = servicio.text;
            servicioSelect.appendChild(option);
        });
        mostrarServicios();
        notificar("Servicios cargados correctamente", "green");
    } catch (error) {
        notificar("Error al cargar los servicios", "red");
    } finally {
        cargaP.innerText = "";
    }
}

function mostrarServicios() {
    listaServiciosDiv.innerHTML = "";
    servicios.forEach(({ text, precio, duracion }) => {
        let servicioDiv = document.createElement("div");
        servicioDiv.innerHTML = `
            <h3>${text}</h3>
            <p>Precio: $${precio}</p>
            <p>Duración: ${duracion} minutos</p>
        `;
        listaServiciosDiv.appendChild(servicioDiv);
    });
}

//llamo a la funcion para cargar los servicios al iniciar la aplicacion
cargarServicios();

//muestra turnos pendientes
function mostrarPendientes() {
    let pendientes = turnos.filter((turno) => !turno.atendida).length;
    avisoP.innerText = pendientes === 0 ? "No hay turnos pendientes." : "Turnos pendientes: " + pendientes;
}
//aviso a los 5seg los pendientes
setTimeout(mostrarPendientes, 5000);

mostrarTurnos(turnos);

//Evento para agregar un turno
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    let nombre = nombreInput.value.trim();
    let servicioValue = servicioSelect.value;
    let fecha = fechaInput.value;
    let hora = horaInput.value;

    if (nombre === "" || servicioValue === "" || fecha === "" || hora === "") {
        notificar("Por favor, complete todos los campos.", "orange");
        return;
    }

    let ocupado = turnos.some((turno) => turno.fecha === fecha && turno.hora === hora);
    if (ocupado) {
        notificar("El horario seleccionado ya está ocupado. Por favor, elija otro horario.", "orange");
        return;
    }

    let servicioElegido = servicios.find((servicio) => servicio.value === servicioValue);

    let nuevoTurno = new Turno(nombre, servicioElegido.text, servicioElegido.precio, servicioElegido.duracion, fecha, hora);
    if (vipCheckbox.checked) {
        turnos.unshift(nuevoTurno);
        notificar("Turno VIP agregado para: " + nuevoTurno.nombre + ".\n Para servicio de: " + nuevoTurno.servicio + ". \n Duracion estimada: " + nuevoTurno.duracion + " minutos. \n Precio: $" + nuevoTurno.precio + ".", "green");
    } else {
        turnos.push(nuevoTurno);
        notificar("Turno agregado para: " + nuevoTurno.nombre + ".\n Para servicio de: " + nuevoTurno.servicio + ". \n Duracion estimada: " + nuevoTurno.duracion + " minutos. \n Precio: $" + nuevoTurno.precio + ".", "green");
    }
    guardarTurnos();
    buscadorInput.value = "";
    mensajesP.innerText = "";
    mostrarTurnosFiltrados();

    nombreInput.value = "";
    servicioSelect.value = "";
    fechaInput.value = "";
    horaInput.value = "";
    vipCheckbox.checked = false;
});

//Evento para buscar turnos por nombre
buscadorInput.onkeyup = () => {
    let turnosFiltrados = mostrarTurnosFiltrados();
    //ternario
    mensajesP.innerText = turnosFiltrados.length === 0 ? "No se encontraron turnos para: " + buscadorInput.value : "";
};
