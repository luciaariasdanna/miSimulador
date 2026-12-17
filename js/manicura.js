const diaInput = document.getElementById("dia");
const pendientesDiv = document.getElementById("pendientes");
const atendidosDiv = document.getElementById("atendidos");
const mensajesP = document.getElementById("mensajes");
const avisoP = document.getElementById("aviso");
const buscadorInput = document.getElementById("buscador");
const vaciarBtn = document.getElementById("vaciar");
const resumenP = document.getElementById("resumen");

diaInput.value = hoy;

cargarServicios("../data/servicios.json");

//Muestra los turnos en el DOM
function mostrarTurnos (lista) {
    pendientesDiv.innerHTML = "";
    atendidosDiv.innerHTML = "";
    lista.forEach((turno) => {
        const { id, nombre, servicio, precio, duracion, atendida, fecha, hora } = turno;
        //Creacion de elementos para cada turno
        const turnoDiv = document.createElement("div");
        //botones para eliminar, atender y cambiar el turno
        const eliminarBtn = document.createElement("button");
        const atenderBtn = document.createElement("button");
        const cambiarBtn = document.createElement("button");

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
                    const index = turnos.indexOf(turno);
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
                notificar("Por favor, elegí un servicio nuevo.", "orange");
            } else{
                const servicioCambiado = servicios.find((servicio) => servicio.value === servicioSelect.value);
                turno.cambiarServicio(servicioCambiado);
                guardarTurnos();
                mostrarTurnosFiltrados();

                notificar(`Turno cambiado para: ${turno.nombre}.\n Para servicio de: ${turno.servicio}.\n Duración estimada: ${turno.duracion} minutos.\n Precio: $${turno.precio}.`, "green");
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
            <p class="atendido">Estado: ${atendida ? "Atendida" : "En espera"}</p>
            <p class="hora">Hora: ${hora}</p>
        `;

        turnoDiv.querySelector(".nombre").innerText = `Nombre: ${nombre}`;

        //Texto de los botones
        eliminarBtn.innerText = "Eliminar";
        atenderBtn.innerText = "Atender";
        cambiarBtn.innerText = "Cambiar servicio";
        eliminarBtn.disabled = atendida; //deshabilito el boton de eliminar si el turno ya fue atendido
        atenderBtn.disabled = atendida; //deshabilito el boton de atender si el turno ya fue atendido
        cambiarBtn.disabled = atendida; //deshabilito el boton de cambiar si el turno ya fue atendido

        //Agrego los elementos al DOM
        const contenedor = atendida ? atendidosDiv : pendientesDiv;
        contenedor.appendChild(turnoDiv);
        turnoDiv.appendChild(eliminarBtn);
        turnoDiv.appendChild(atenderBtn);
        turnoDiv.appendChild(cambiarBtn);
    });
    mostrarResumen();
}

//Muestra un resumen de los turnos en el DOM
function mostrarResumen() {
    const turnosDelDia = turnos.filter((turno) => turno.fecha === diaInput.value);
    const totalTurnos = turnosDelDia.length;
    const totalAtendidos = turnosDelDia.filter((turno) => turno.atendida).length;
    const totalPendientes = totalTurnos - totalAtendidos;
    const ingresosEstimados = turnosDelDia.reduce((total, turno) => total + turno.precio, 0);
    const ingresosAtendidos = turnosDelDia.filter((turno) => turno.atendida).reduce((total, turno) => total + turno.precio, 0);
    resumenP.innerText = `Resumen del ${formatearFecha(diaInput.value)}: \n${totalTurnos} ${totalTurnos === 1 ? "turno en total" : "turnos en total"}, \n${totalAtendidos} ${totalAtendidos === 1 ? "atendido" : "atendidos"} y ${totalPendientes} ${totalPendientes === 1 ? "pendiente" : "pendientes"}.\nIngresos del día: $${ingresosAtendidos}.\nIngresos estimados: $${ingresosEstimados}.`;
}

function mostrarTurnosFiltrados() {
    const busqueda = buscadorInput.value.toLowerCase();
    const turnosFiltrados = turnos.filter((turno) => turno.nombre.toLowerCase().includes(busqueda) && turno.fecha === diaInput.value);
    turnosFiltrados.sort((a, b) => horaAMinutos(a.hora) - horaAMinutos(b.hora));
    mostrarTurnos(turnosFiltrados);
    return turnosFiltrados;
}

//muestra turnos pendientes
function mostrarPendientes() {
    const pendientes = turnos.filter((turno) => !turno.atendida && turno.fecha === hoy).length;
    avisoP.innerText = pendientes === 0 ? `No hay turnos pendientes para hoy.` : `Turnos pendientes de hoy: ${pendientes}`;
}

//aviso a los 5seg los pendientes
setTimeout(mostrarPendientes, 5000);

mostrarTurnosFiltrados();

//Evento para buscar turnos por nombre
buscadorInput.onkeyup = () => {
    const turnosFiltrados = mostrarTurnosFiltrados();
    mensajesP.innerText = turnosFiltrados.length === 0 ? `No se encontraron turnos para: ${buscadorInput.value}` : "";
};

//Evento para cambiar de dia
diaInput.addEventListener("change", mostrarTurnosFiltrados);

//Evento para vaciar todos los turnos
vaciarBtn.onclick = () => {
    if (turnos.length === 0){
        notificar("No hay turnos para borrar.", "orange");
    } else {
        Swal.fire({
            title: "¿Seguro querés eliminar todos los turnos?",
            text: "Esta acción no se puede deshacer.",
            icon: "warning", 
            showCancelButton: true,
            confirmButtonText: "Sí, borrar todo",
            cancelButtonText: "No, cancelar"
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem("turnos");
                turnos = [];
                Turno.id = 0;
                mostrarPendientes();
                mostrarTurnosFiltrados();
                notificar("Se eliminaron todos los turnos.", "red");
            }
        });
    }
};