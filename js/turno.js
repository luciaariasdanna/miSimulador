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
let turnos = JSON.parse(localStorage.getItem("turnos")) || [];

//realizo un mapeo del array de turnos para que cada turno sea una instancia de la clase Turno
turnos = turnos.map(turno => {
    const nuevoTurno = new Turno(turno.nombre, turno.servicio, turno.precio, turno.duracion, turno.fecha, turno.hora);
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

const servicioSelect = document.getElementById("servicio");
const cargaP = document.getElementById("carga");

//notificacion con toastify
function notificar(texto, color) {
    Toastify({
        text: texto,
        duration: 3000,
        style: {background: color},
    }).showToast();
}

//fecha de hoy formato aaaa-mm-dd
const hoy = new Date().toLocaleDateString("sv-SE"); // Formato AAAA-MM-DD

//funcion para dar vuelta la fecha (como la usamos en arg)
function formatearFecha(fecha) {
    const [anio, mes, dia] = fecha.split("-");
    return `${dia}/${mes}/${anio}`;
}

//cambia la hora a minutos
function horaAMinutos(hora){
    const [horas, minutos] = hora.split(":");
    return Number(horas) * 60 + Number(minutos);
}

//carga de servicios
async function cargarServicios(ruta) {
    cargaP.innerText = "Cargando servicios...";
    try {
        const response = await fetch(ruta);
        if (!response.ok) {
            throw new Error("Error al cargar los servicios");
        }
        const data = await response.json();
        servicios = data;

        //lleno el select de servicios con los datos del json
        servicios.forEach((servicio) => {
            const option = document.createElement("option");
            option.value = servicio.value;
            option.text = servicio.text;
            servicioSelect.appendChild(option);
        });
        notificar("Servicios cargados correctamente", "green");
    } catch (error) {
        notificar("Error al cargar los servicios", "red");
    } finally {
        cargaP.innerText = "";
    }
} 