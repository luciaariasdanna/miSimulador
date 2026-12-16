let turnosDiv = document.getElementById("turnos");
let mensajesP = document.getElementById("mensajes");
let avisoP = document.getElementById("aviso");
let buscadorInput = document.getElementById("buscador");
let resumenP = document.getElementById("resumen");

cargarServicios("../data/servicios.json");

//Muestra los turnos en el DOM
function mostrarTurnos (lista) {
    turnosDiv.innerHTML = "";
    lista.forEach((turno) => {
        const { id, nombre, servicio, precio, duracion, atendida, fecha, hora } = turno;
        //Creacion de elementos para cada turno
        let turnoDiv = document.createElement("div");
        //botones para eliminar, atender y cambiar el turno
        let eliminarBtn = document.createElement("button");
        let atenderBtn = document.createElement("button");
        let cambiarBtn = document.createElement("button");

        //Eventos de los botones
        eliminarBtn.onclick = () => {
            Swal.fire({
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
                        mostrarPendientes();
                        mostrarTurnosFiltrados();
                    }
                    notificar(`Turno eliminado para: ${turno.nombre}.\n Para servicio de: ${turno.servicio}.\n Precio: $${turno.precio}.`, "red");
                }
            });
            
        };

        atenderBtn.onclick = () => {
            turno.atender();
            notificar(`Turno atendido para: ${turno.nombre}.\n Para servicio de: ${turno.servicio}.\n Precio: $${turno.precio}.`, "green");
            guardarTurnos();
            mostrarPendientes();
            mostrarTurnosFiltrados();
            
        };

        cambiarBtn.onclick = () => {
            if (servicioSelect.value === "") {
                notificar("Por favor, seleccione un nuevo servicio para cambiar el turno.", "orange");
            } else{
                let servicioCambiado = servicios.find((servicio) => servicio.value === servicioSelect.value);
                turno.cambiarServicio(servicioCambiado);
                guardarTurnos();
                mostrarTurnosFiltrados();

                notificar(`Turno cambiado para: ${turno.nombre}.\n Para servicio de: ${turno.servicio}.\n Duracion estimada: ${turno.duracion} minutos.\n Precio: $${turno.precio}.`, "green");
                servicioSelect.value = "";  
            }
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

        turnoDiv.querySelector(".nombre").innerText = `Nombre: ${nombre}`;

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
    });
    mostrarResumen();
}

//Muestra un resumen de los turnos en el DOM
function mostrarResumen() {
    let totalTurnos = turnos.length;
    let totalAtendidos = turnos.filter((turno) => turno.atendida).length;
    let totalPendientes = totalTurnos - totalAtendidos;
    let ingresosEstimados = turnos.reduce((total, turno) => total + turno.precio, 0);
    let ingresosAtendidos = turnos.filter((turno) => turno.atendida && turno.fecha === hoy).reduce((total, turno) => total + turno.precio, 0);

    resumenP.innerText = `Resumen: \n${totalTurnos} turnos en total, \n${totalAtendidos} atendidos y ${totalPendientes} pendientes.\nIngresos del dia: $${ingresosAtendidos}.\nIngresos estimados: $${ingresosEstimados}.`;
}

function mostrarTurnosFiltrados() {
    let busqueda = buscadorInput.value.toLowerCase();
    let turnosFiltrados = turnos.filter((turno) => turno.nombre.toLowerCase().includes(busqueda));
    mostrarTurnos(turnosFiltrados);
    return turnosFiltrados;
}

//muestra turnos pendientes
function mostrarPendientes() {
    let pendientes = turnos.filter((turno) => !turno.atendida).length;
    avisoP.innerText = pendientes === 0 ? `No hay turnos pendientes.` : `Turnos pendientes: ${pendientes}`;
}

//aviso a los 5seg los pendientes
setTimeout(mostrarPendientes, 5000);

mostrarTurnos(turnos);

//Evento para buscar turnos por nombre
buscadorInput.onkeyup = () => {
    let turnosFiltrados = mostrarTurnosFiltrados();
    //ternario
    mensajesP.innerText = turnosFiltrados.length === 0 ? `No se encontraron turnos para: ${buscadorInput.value}` : "";
};
