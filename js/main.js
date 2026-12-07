//Array de servicios
let servicios = [
    { value: "semipermanente", text: "Esmaltado Semipermanente", precio: 15000, duracion: 45 },
    { value: "kapping", text: "Kapping", precio: 20000, duracion: 60 },
    { value: "softgel", text: "SoftGel", precio: 25000, duracion: 90 }
];

//Clase Turno
class Turno {
    static id = 0;  //variable estatica para llevar el control del id de los turnos
    //constructor de la clase Turno
    constructor(nombre, servicio, precio, duracion) {
        this.id = ++Turno.id;
        this.nombre = nombre;
        this.servicio = servicio;
        this.precio = precio;
        this.duracion = duracion;
        this.atendida = false;  //el turno inicia como no atendido
    }

    //metodo para marcar el turno como atendido
    atender() {
        this.atendida = true;
    }   
}

//Creacion de turnos de ejemplo
const turno1 = new Turno("Claudia", servicios[0].text, servicios[0].precio, servicios[0].duracion);
const turno2 = new Turno("Maria", servicios[1].text, servicios[1].precio, servicios[1].duracion);
const turno3 = new Turno("Ana", servicios[2].text, servicios[2].precio, servicios[2].duracion);
const turno4 = new Turno("Lucia", servicios[0].text, servicios[0].precio, servicios[0].duracion);
const turno5 = new Turno("Sofia", servicios[1].text, servicios[1].precio, servicios[1].duracion);    

//array de turnos
let turnos = JSON.parse(localStorage.getItem("turnos")) ?? [turno1, turno2, turno3, turno4, turno5];

//realizo un mapeo del array de turnos para que cada turno sea una instancia de la clase Turno
turnos = turnos.map(turno => {
    let nuevoTurno = new Turno(turno.nombre, turno.servicio, turno.precio, turno.duracion);
    nuevoTurno.id = turno.id;
    nuevoTurno.atendida = turno.atendida;
    return nuevoTurno;
});

//actualizo el id estatico de la clase Turno para que no se repitan los ids

Turno.id = Math.max(...turnos.map(turno => turno.id), 0);  

//funcion para guardar turnos en localStorage
function guardarTurnos () {
    localStorage.setItem("turnos", JSON.stringify(turnos));
}

//Seleccion y creacion de elementos del DOM
let nombreInput = document.getElementById("nombre");
let servicioSelect = document.getElementById("servicio");
let agregarTurnoBtn = document.getElementById("agregar-turno");
let turnosDiv = document.getElementById("turnos");
let mensajesP = document.getElementById("mensajes");
let vipCheckbox = document.getElementById("vip");
let buscadorInput = document.getElementById("buscador");
let resumenP = document.getElementById("resumen");

//Muestra los turnos en el DOM
function mostrarTurnos (lista) {
    turnosDiv.innerHTML = "";
    for (const turno of lista) {
        const { id, nombre, servicio, precio, duracion, atendida } = turno;
        //Creacion de elementos para cada turno
        let turnoDiv = document.createElement("div");
        //botones para eliminar, atender y cambiar el turno
        let eliminarBtn = document.createElement("button");
        let atenderBtn = document.createElement("button");
        let cambiarBtn = document.createElement("button");

        //Eventos de los botones
        eliminarBtn.onclick = () => {
            let index = turnos.indexOf(turno);
            if (index > -1) {
                turnos.splice(index, 1);
                guardarTurnos();
                mostrarTurnos(turnos);
               
            }
            mensajesP.innerText = "Turno eliminado para: " + turno.nombre + ".\n Para servicio de: " + turno.servicio + ". \n Precio: $" + turno.precio + ".";
        };

        atenderBtn.onclick = () => {
            turno.atender();
            mensajesP.innerText = "Turno atendido para: " + turno.nombre + ".\n Para servicio de: " + turno.servicio + ".\n Precio: $" + turno.precio + ".";
            guardarTurnos();
            mostrarTurnos(turnos);
            
        };

        cambiarBtn.onclick = () => {
            if (servicioSelect.value === "") {
                mensajesP.innerText = "Por favor, seleccione un nuevo servicio para cambiar el turno.";
                return;
            }

            let servicioCambiado = servicios.find((servicio) => servicio.value === servicioSelect.value);
            let nuevoTurno = new Turno(turno.nombre, servicioCambiado.text, servicioCambiado.precio, servicioCambiado.duracion);
            let index = turnos.indexOf(turno);

            if (index > -1) {
                turnos.splice(index, 1, nuevoTurno);
                guardarTurnos();
                mostrarTurnos(turnos);
            }

            mensajesP.innerText = "Turno cambiado para: " + nuevoTurno.nombre + ".\n Para servicio de: " + nuevoTurno.servicio + ". \n Duracion estimada: " + nuevoTurno.duracion + " minutos. \n Precio: $" + nuevoTurno.precio + ".";
            servicioSelect.value = "";
        };
        //Contenido del turno
        turnoDiv.innerHTML = `
            <span class="id">N° Turno: ${id}</span>
            <h3 class="nombre">Nombre: ${nombre}</h3>
            <p class="servicio">Servicio: ${servicio}</p>
            <p class="precio">Precio: $${precio}</p>
            <p class="duracion">Duración: ${duracion} minutos</p>
            <p class="atendido">Estado: ${atendida ? "Atendida/o" : "En espera"}</p>
        `;

        //Texto de los botones
        eliminarBtn.innerText = "Eliminar";
        atenderBtn.innerText = "Atender";
        cambiarBtn.innerText = "Cambiar Servicio";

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
    let totalIngresos = turnos.reduce((total, turno) => total + turno.precio, 0);

    resumenP.innerText = "Resumen: \n" + totalTurnos + " turnos en total, \n" + totalAtendidos + " atendidos y " + totalPendientes + " pendientes.\nIngresos totales: $" + totalIngresos + ".";
}

mostrarTurnos(turnos);

//Evento para agregar un turno
agregarTurnoBtn.onclick = () => {
    let nombre = nombreInput.value;
    let servicioValue = servicioSelect.value;

    if (nombre === "" || servicioValue === "") {
        mensajesP.innerText = "Por favor, complete todos los campos.";
        return;
    }

    let servicioElegido = servicios.find((servicio) => servicio.value === servicioValue);

    let nuevoTurno = new Turno(nombre, servicioElegido.text, servicioElegido.precio, servicioElegido.duracion);
    if (vipCheckbox.checked) {
        turnos.unshift(nuevoTurno);
        mensajesP.innerText = "Turno VIP agregado para: " + nuevoTurno.nombre + ".\n Para servicio de: " + nuevoTurno.servicio + ". \n Duracion estimada: " + nuevoTurno.duracion + " minutos. \n Precio: $" + nuevoTurno.precio + ".";
    } else {
        turnos.push(nuevoTurno);
        mensajesP.innerText = "Turno agregado para: " + nuevoTurno.nombre + ".\n Para servicio de: " + nuevoTurno.servicio + ". \n Duracion estimada: " + nuevoTurno.duracion + " minutos. \n Precio: $" + nuevoTurno.precio + ".";
    }
    guardarTurnos();
    mostrarTurnos(turnos);

    nombreInput.value = "";
    servicioSelect.value = "";
    vipCheckbox.checked = false;
};

//Evento para buscar turnos por nombre
buscadorInput.onkeyup = () => {
    let busqueda = buscadorInput.value.toLowerCase();
    let turnosFiltrados = turnos.filter((turno) => turno.nombre.toLowerCase().includes(busqueda));
    mostrarTurnos(turnosFiltrados);
    
    //ternario
    mensajesP.innerText = turnosFiltrados.length === 0 ? "No se encontraron turnos para: " + buscadorInput.value : "";
};
