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
    servicios.forEach(({ value, text, precio, duracion }) => {
        let servicioDiv = document.createElement("div");
        servicioDiv.innerHTML = `
            <h3>${text}</h3>
            <p>Precio: $${precio}</p>
            <p>Duración: ${duracion} minutos</p>
        `;

        let reservarBtn = document.createElement("button");
        reservarBtn.innerText = "Reservar";
        reservarBtn.onclick = () => {
            servicioSelect.value = value;
            nombreInput.focus();
        };
        servicioDiv.appendChild(reservarBtn);

        listaServiciosDiv.appendChild(servicioDiv);
    });
}

//cambia la hora a minutos
function horaAMinutos(hora){
    const [horas, minutos] = hora.split(":");
    return Number(horas) * 60 + Number(minutos);
}

//calcula con minutos la duracion de los turnos para que no se superpongan
function estaOcupado(fecha, hora, duracion) {
    const inicioNuevo = horaAMinutos(hora);
    const finNuevo = inicioNuevo + duracion;

    return turnos.some((turno) => {
        const inicioTurno = horaAMinutos(turno.hora);
        const finTurno = inicioTurno + turno.duracion;
        return turno.fecha === fecha && inicioNuevo < finTurno && finNuevo > inicioTurno;
    });
}

//Evento para agregar un turno
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    let nombre = nombreInput.value.trim();
    let servicioValue = servicioSelect.value;
    let fecha = fechaInput.value;
    let hora = horaInput.value;
    let servicioElegido = servicios.find((servicio) => servicio.value === servicioValue);

    if (nombre === "" || servicioValue === "" || fecha === "" || hora === "") {
        notificar("Por favor, complete todos los campos.", "orange");
    } else if (estaOcupado(fecha, hora, servicioElegido.duracion)) {
        notificar("El horario seleccionado se superpone con otro turno. Por favor, elija otro horario.", "orange");
    } else {
        Swal.fire({
            title: "¿Confirmás tu turno?",
            text: `${servicioElegido.text} el ${formatearFecha(fechaInput.value)} a las ${horaInput.value}. Precio: $${servicioElegido.precio}.`,
            icon: "question",
            showCancelButton: true, 
            confirmButtonText: "confirmar",
            cancelButtonText: "cancelar", 
        }).then((result) => {
            if (result.isConfirmed) {
                let nuevoTurno = new Turno(nombre, servicioElegido.text, servicioElegido.precio, servicioElegido.duracion, fecha, hora);
                turnos.push(nuevoTurno);
                guardarTurnos();

                Swal.fire({
                    title: "Turno Reservado!",
                    text: `Tu número de turno es ${nuevoTurno.id}. ¡Te esperamos!`,
                    icon: "success"
                });
                formulario.reset();
            }
        });
    }
});