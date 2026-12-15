//Seleccion y creacion de elementos del DOM
let nombreInput = document.getElementById("nombre");
let formulario = document.getElementById("formulario");
let fechaInput = document.getElementById("fecha");
let horaInput = document.getElementById("hora");
let listaServiciosDiv = document.getElementById("lista-servicios");

cargarServicios("./data/servicios.json").then(mostrarServicios);

fechaInput.min = hoy; // establece la fecha mínima como "hoy", no deja agendar para fechas anteriores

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

//Evento para agregar un turno
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    let nombre = nombreInput.value.trim();
    let servicioValue = servicioSelect.value;
    let fecha = fechaInput.value;
    let hora = horaInput.value;
    let ocupado = turnos.some((turno) => turno.fecha === fecha && turno.hora === hora);

    if (nombre === "" || servicioValue === "" || fecha === "" || hora === "") {
        notificar("Por favor, complete todos los campos.", "orange");
    } else if (ocupado) {
        notificar("El horario seleccionado ya está ocupado. Por favor, elija otro horario.", "orange");
    } else { 
        let servicioElegido = servicios.find((servicio) => servicio.value === servicioValue);
        let nuevoTurno = new Turno(nombre, servicioElegido.text, servicioElegido.precio, servicioElegido.duracion, fecha, hora);
        
        turnos.push(nuevoTurno);
        notificar(`Turno agregado para: ${nuevoTurno.nombre}.\n Para servicio de: ${nuevoTurno.servicio}.\n Duracion estimada: ${nuevoTurno.duracion} minutos.\n Precio: $${nuevoTurno.precio}.`, "green");

        guardarTurnos();
       
        nombreInput.value = "";
        servicioSelect.value = "";
        fechaInput.value = "";
        horaInput.value = "";
    }
});