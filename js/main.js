const turnosDelDia = ["sofia", "valentina", "camila", "martina", "lucia"];

let continuar = true;

console.log("💅 ¡Bienvenida al sistema de turnos del salón de uñas!");

function pedirTexto(mensaje) {
    let texto = prompt(mensaje);
    while (texto === null || texto === "") {
        alert("⚠️ Debes escribir un nombre.");
        texto = prompt(mensaje);
    }
    return texto.toLowerCase();
}

function pedirNumeroDeTurno(mensaje, cantidad) {
    let numero = parseInt(prompt(mensaje));
    while (isNaN(numero) || numero < 1 || numero > cantidad) {
        alert(`⚠️ Debes ingresar un número entre 1 y ${cantidad}.`);
        numero = parseInt(prompt(mensaje));
    }
    return numero;
}

function mostrarTurnos(lista) {
    console.log("--- Turnos del día ---");
    let mensaje = "💅 Turnos del día:\n";
    let numeroDeTurno = 1;
    for (const clienta of lista) {
        console.log(`Turno ${numeroDeTurno}: ${clienta}`);
        mensaje = mensaje + `Turno ${numeroDeTurno}: ${clienta}\n`;
        numeroDeTurno++;
    }
    console.log(`Total: ${lista.length} clientas en espera`);
    mensaje = mensaje + `Total: ${lista.length} clientas en espera`;
    alert(mensaje);
}

function agregarClienta(lista) {
    const nombre = pedirTexto("Nombre de la nueva clienta:");
    lista.push(nombre); // entra al final de la lista
    console.log(`✅ ${nombre} fue agregada al final de la lista.`);
    alert(`${nombre} tiene el turno N° ${lista.length}.`);
}

function agregarClientaConPrioridad(lista) {
    const nombre = pedirTexto("Nombre de la clienta con prioridad:");
    lista.unshift(nombre); // entra al principio: es prioridad
    console.log(`⭐ ${nombre} fue agregada con prioridad al principio de la lista.`);
    alert(`${nombre} será la próxima en ser atendida.`);
}

function atenderClienta(lista) {
    if (lista.length === 0) {
        console.log("❌ No hay clientas en espera.");
        alert("No hay clientas en espera.");
        return;
    }
    const atendida = lista.shift(); 
    console.log(`Se ha eliminado el elemento: ${atendida}`);
    alert(`💅 ${atendida} pasa a ser atendida.`);
}

function cancelarUltimoTurno(lista) {
    if (lista.length === 0) {
        console.log("❌ No hay turnos para cancelar.");
        alert("No hay turnos para cancelar.");
        return;
    }
    const cancelada = lista.pop(); 
    console.log(`Se ha eliminado el elemento: ${cancelada}`);
    alert(`Se canceló el turno de ${cancelada}.`);
}

function buscarClienta(lista) {
    const buscada = pedirTexto("¿Qué clienta querés buscar?");
    if (lista.includes(buscada)) {
        const posicion = lista.indexOf(buscada);
        console.log(`✅ "${buscada}" está en la lista, en la posición ${posicion} (turno N° ${posicion + 1}).`);
        alert(`${buscada} tiene el turno N° ${posicion + 1}.`);
    } else {
        console.log(`❌ "${buscada}" no tiene turno.`);
        alert(`${buscada} no tiene turno.`);
    }
}

function cambiarTurno(lista) {
    if (lista.length === 0) {
        console.log("❌ No hay turnos para cambiar.");
        alert("No hay turnos para cambiar.");
        return;
    }
    mostrarTurnos(lista);
    const numeroDeTurno = pedirNumeroDeTurno(`¿Qué número de turno querés cambiar? (1 a ${lista.length})`, lista.length);
    const indice = numeroDeTurno - 1;
    const nuevaClienta = pedirTexto("Nombre de la clienta que toma ese turno:");
    const reemplazada = lista.splice(indice, 1, nuevaClienta);
    console.log(`🔄 El turno N° ${numeroDeTurno} pasó de ${reemplazada[0]} a ${nuevaClienta}.`);
    alert(`Ahora el turno N° ${numeroDeTurno} es de ${nuevaClienta}.`);
}

mostrarTurnos(turnosDelDia);

do {
    const opcion = prompt(
        "Seleccione una opción:\n" +
        "1. Ver turnos del día\n" +
        "2. Agregar clienta\n" +
        "3. Agregar clienta con prioridad\n" +
        "4. Atender a la próxima clienta\n" +
        "5. Cancelar el último turno\n" +
        "6. Buscar una clienta\n" +
        "7. Cambiar un turno\n" +
        "0. Salir"
    );

    switch (opcion) {
        case "1":
            mostrarTurnos(turnosDelDia);
            break;
        case "2":
            agregarClienta(turnosDelDia);
            break;
        case "3":
            agregarClientaConPrioridad(turnosDelDia);
            break;
        case "4":
            atenderClienta(turnosDelDia);
            break;
        case "5":
            cancelarUltimoTurno(turnosDelDia);
            break;
        case "6":
            buscarClienta(turnosDelDia);
            break;
        case "7":
            cambiarTurno(turnosDelDia);
            break;
        case "0":
        case null:
            continuar = false;
            break;
        default:
            console.log("❌ Opción no válida.");
            alert("❌ Opción no válida. Elige un número del 0 al 7.");
            break;
    }
} while (continuar);

mostrarTurnos(turnosDelDia);
console.log("👋 Simulador finalizado.");
alert("Gracias por usar el sistema de turnos. ¡Hasta luego!");
