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

    // Devuelve un texto con los datos del turno
    describir() {
        const estado = this.atendida ? "atendida" : "en espera";
        return `#${this.id} ${this.clienta} - ${this.servicio} (${this.duracion} min) - $${this.precio} (${estado})`;
    }
}

// ==================== DATOS INICIALES ====================
// Servicios que ofrece el salon
const servicios = [
    { nombre: "Esmaltado semipermanente", precio: 15000, duracion: 60 },
    { nombre: "Kapping", precio: 18000, duracion: 90 },
    { nombre: "SoftGel", precio: 22000, duracion: 120 }
];

// Instancias de la clase Turno creadas con new
const turno1 = new Turno("sofia", servicios[0].nombre, servicios[0].precio, servicios[0].duracion);
const turno2 = new Turno("valentina", servicios[1].nombre, servicios[1].precio, servicios[1].duracion);
const turno3 = new Turno("camila", servicios[2].nombre, servicios[2].precio, servicios[2].duracion);
const turno4 = new Turno("martina", servicios[0].nombre, servicios[0].precio, servicios[0].duracion);
const turno5 = new Turno("lucia", servicios[1].nombre, servicios[1].precio, servicios[1].duracion);

// Prueba del metodo: camila es clienta frecuente y tiene 10% de descuento
turno3.aplicarDescuento(10);
console.log(`🎁 Descuento aplicado: ${turno3.describir()}`);

// Array con la fila de turnos
const turnosDelDia = [turno1, turno2, turno3, turno4, turno5];

// Array con los turnos que ya fueron atendidos
const turnosAtendidos = [];

let continuar = true;

console.log("💅 ¡Bienvenida al sistema de turnos del salón de uñas!");

// ==================== FUNCIONES DE ENTRADA ====================
// Pide un texto y no deja avanzar si esta vacio
function pedirTexto(mensaje) {
    let texto = prompt(mensaje);
    while (texto === null || texto === "") {
        alert("⚠️ Debes escribir un nombre.");
        texto = prompt(mensaje);
    }
    return texto.toLowerCase();
}

// Pide un numero y valida que este entre un min y un max
function pedirNumeroEntre(mensaje, minimo, maximo) {
    let numero = parseInt(prompt(mensaje));
    while (isNaN(numero) || numero < minimo || numero > maximo) {
        alert(`⚠️ Debes ingresar un número entre ${minimo} y ${maximo}.`);
        numero = parseInt(prompt(mensaje));
    }
    return numero;
}

// Muestra los servicios y devuelve el elegido
function elegirServicio() {
    let mensaje = "Elegí el servicio:\n";
    // forEach: recorre cada servicio y arma el texto del menu
    servicios.forEach((servicio, indice) => {
        mensaje = mensaje + `${indice + 1}. ${servicio.nombre} - ${servicio.duracion} min ($${servicio.precio})\n`;
    });
    const opcion = pedirNumeroEntre(mensaje, 1, servicios.length);
    return servicios[opcion - 1];
}

// Crea un nuevo objeto Turno
function crearTurno() {
    const nombre = pedirTexto("Nombre de la clienta:");
    // some: avisa si la clienta ya tiene un turno en la fila
    const yaTieneTurno = turnosDelDia.some((turno) => turno.clienta === nombre);
    if (yaTieneTurno) {
        console.log(`⚠️ ${nombre} ya tenía un turno en la fila.`);
        alert(`⚠️ Ojo: ${nombre} ya tiene un turno en la fila.`);
    }
    const servicio = elegirServicio();
    const nuevoTurno = new Turno(nombre, servicio.nombre, servicio.precio, servicio.duracion);
    return nuevoTurno;
}

// ==================== FUNCIONES DEL SIMULADOR ====================
// Recorre la fila y muestra cada turno
function mostrarTurnos(lista) {
    console.log("--- Turnos del día ---");
    let mensaje = "💅 Turnos del día:\n";
    // forEach: recorre la fila y muestra cada turno con su numero
    lista.forEach((turno, indice) => {
        console.log(`Turno ${indice + 1}: ${turno.describir()}`);
        mensaje = mensaje + `Turno ${indice + 1}: ${turno.describir()}\n`;
    });
    console.log(`Total: ${lista.length} clientas en espera`);
    mensaje = mensaje + `Total: ${lista.length} clientas en espera`;
    alert(mensaje);
}

// Agrega un turno al final de la fila
function agregarClienta(lista) {
    const turno = crearTurno();
    lista.push(turno);
    console.log(`✅ Agregada al final: ${turno.describir()}`);
    alert(`${turno.clienta} tiene el turno N° ${lista.length}.`);
}

// Agrega un turno al principio de la fila (prioridad)
function agregarClientaConPrioridad(lista) {
    const turno = crearTurno();
    lista.unshift(turno);
    console.log(`⭐ Agregada con prioridad: ${turno.describir()}`);
    alert(`${turno.clienta} será la próxima en ser atendida.`);
}

// Saca a la primera de la fila y la marca como atendida
function atenderClienta(lista) {
    if (lista.length === 0) {
        console.log("❌ No hay clientas en espera.");
        alert("No hay clientas en espera.");
        return;
    }
    const turno = lista.shift();
    turno.atender();
    turnosAtendidos.push(turno);
    console.log(`💅 Atendida: ${turno.describir()}`);
    alert(`💅 ${turno.clienta} pasa a ser atendida.\nServicio: ${turno.servicio}\nA cobrar: $${turno.precio}`);
}

// Elimina el ultimo turno de la fila
function cancelarUltimoTurno(lista) {
    if (lista.length === 0) {
        console.log("❌ No hay turnos para cancelar.");
        alert("No hay turnos para cancelar.");
        return;
    }
    const cancelado = lista.pop();
    console.log(`Se canceló el turno: ${cancelado.describir()}`);
    alert(`Se canceló el turno de ${cancelado.clienta}.`);
}

// Busca una clienta por nombre en la fila
function buscarClienta(lista) {
    const buscada = pedirTexto("¿Qué clienta querés buscar?");
    // find: devuelve el primer turno con ese nombre (o undefined si no hay)
    const turnoEncontrado = lista.find((turno) => turno.clienta === buscada);
    if (turnoEncontrado) {
        const posicion = lista.indexOf(turnoEncontrado);
        console.log(`✅ Encontrada en el turno N° ${posicion + 1}: ${turnoEncontrado.describir()}`);
        alert(`${buscada} tiene el turno N° ${posicion + 1}.\nServicio: ${turnoEncontrado.servicio}\nPrecio: $${turnoEncontrado.precio}`);
    } else {
        console.log(`❌ "${buscada}" no tiene turno.`);
        alert(`${buscada} no tiene turno.`);
    }
}

// Reemplaza un turno de la fila por uno nuevo
function cambiarTurno(lista) {
    if (lista.length === 0) {
        console.log("❌ No hay turnos para cambiar.");
        alert("No hay turnos para cambiar.");
        return;
    }
    mostrarTurnos(lista);
    const numeroDeTurno = pedirNumeroEntre(`¿Qué número de turno querés cambiar? (1 a ${lista.length})`, 1, lista.length);
    const nuevoTurno = crearTurno();
    const reemplazado = lista.splice(numeroDeTurno - 1, 1, nuevoTurno);
    console.log(`🔄 El turno N° ${numeroDeTurno} pasó de ${reemplazado[0].clienta} a ${nuevoTurno.clienta}.`);
    alert(`Ahora el turno N° ${numeroDeTurno} es de ${nuevoTurno.clienta}.`);
}

// Aplica un descuento al turno elegido usando el metodo de la clase
function descontarTurno(lista) {
    if (lista.length === 0) {
        console.log("❌ No hay turnos para descontar.");
        alert("No hay turnos para descontar.");
        return;
    }
    mostrarTurnos(lista);
    const numeroDeTurno = pedirNumeroEntre(`¿A qué turno le aplicás descuento? (1 a ${lista.length})`, 1, lista.length);
    const porcentaje = pedirNumeroEntre("¿Qué porcentaje de descuento? (1 a 50)", 1, 50);
    const turno = lista[numeroDeTurno - 1];
    turno.aplicarDescuento(porcentaje);
    console.log(`🎁 ${porcentaje}% de descuento: ${turno.describir()}`);
    alert(`${turno.clienta} ahora paga $${turno.precio}.`);
}

// Muestra los turnos de un servicio y cuanto suman
function verTurnosPorServicio(lista) {
    const servicio = elegirServicio();
    // filter: se queda solo con los turnos del servicio elegido
    const turnosDelServicio = lista.filter((turno) => turno.servicio === servicio.nombre);
    if (turnosDelServicio.length === 0) {
        console.log(`❌ No hay turnos de ${servicio.nombre}.`);
        alert(`No hay turnos de ${servicio.nombre}.`);
        return;
    }
    // reduce: suma el precio de esos turnos
    const totalDelServicio = turnosDelServicio.reduce((acumulado, turno) => acumulado + turno.precio, 0);
    console.log(`--- Turnos de ${servicio.nombre} ---`);
    turnosDelServicio.forEach((turno) => console.log(turno.describir()));
    console.log(`Cantidad: ${turnosDelServicio.length} - Total: $${totalDelServicio}`);
    alert(`${servicio.nombre}:\n${turnosDelServicio.length} turnos en espera\nTotal a cobrar: $${totalDelServicio}`);
}

// Muestra los turnos que no pasan de un precio maximo
function verTurnosHastaPrecio(lista) {
    const precioMaximo = pedirNumeroEntre("¿Cuál es el precio máximo? (1 a 100000)", 1, 100000);
    // filter: se queda con los turnos que cuestan hasta ese precio
    const turnosEconomicos = lista.filter((turno) => turno.precio <= precioMaximo);
    if (turnosEconomicos.length === 0) {
        console.log(`❌ No hay turnos de hasta $${precioMaximo}.`);
        alert(`No hay turnos de hasta $${precioMaximo}.`);
        return;
    }
    console.log(`--- Turnos de hasta $${precioMaximo} ---`);
    let mensaje = `Turnos de hasta $${precioMaximo}:\n`;
    turnosEconomicos.forEach((turno) => {
        console.log(turno.describir());
        mensaje = mensaje + `${turno.describir()}\n`;
    });
    alert(mensaje);
}

// Muestra solo los nombres de las clientas en espera
function verListaDeClientas(lista) {
    if (lista.length === 0) {
        console.log("❌ No hay clientas en espera.");
        alert("No hay clientas en espera.");
        return;
    }
    // map: transforma cada turno en un texto corto con nombre y servicio
    const listaDeClientas = lista.map((turno, indice) => `${indice + 1}. ${turno.clienta} → ${turno.servicio}`);
    console.log("--- Lista de clientas ---");
    console.log(listaDeClientas);
    alert("Lista de clientas:\n" + listaDeClientas.join("\n"));
}

// Calcula cuanto falta para terminar la fila y cuanto se va a cobrar
function verTiempoYCaja(lista) {
    // reduce: suma los minutos y los precios de todos los turnos en espera
    const minutosTotales = lista.reduce((acumulado, turno) => acumulado + turno.duracion, 0);
    const totalACobrar = lista.reduce((acumulado, turno) => acumulado + turno.precio, 0);
    console.log(`⏱️ Tiempo para atender la fila: ${minutosTotales} min`);
    console.log(`💰 Total a cobrar de la fila: $${totalACobrar}`);
    alert(`Clientas en espera: ${lista.length}\nTiempo para atenderlas: ${minutosTotales} min\nTotal a cobrar: $${totalACobrar}`);
}

// Muestra el resumen final con lo recaudado
function mostrarResumen() {
    console.log("--- Resumen del día ---");
    turnosAtendidos.forEach((turno) => console.log(turno.describir()));
    // reduce: suma lo que pago cada clienta atendida
    const totalRecaudado = turnosAtendidos.reduce((acumulado, turno) => acumulado + turno.precio, 0);
    console.log(`Clientas atendidas: ${turnosAtendidos.length}`);
    console.log(`Total recaudado: $${totalRecaudado}`);
    alert(`Clientas atendidas: ${turnosAtendidos.length}\nTotal recaudado: $${totalRecaudado}`);
}

// ==================== MENU PRINCIPAL ====================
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
        "8. Aplicar descuento a un turno\n" +
        "9. Ver turnos por servicio\n" +
        "10. Ver turnos hasta un precio\n" +
        "11. Ver lista de clientas\n" +
        "12. Ver tiempo de espera y total a cobrar\n" +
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
        case "8":
            descontarTurno(turnosDelDia);
            break;
        case "9":
            verTurnosPorServicio(turnosDelDia);
            break;
        case "10":
            verTurnosHastaPrecio(turnosDelDia);
            break;
        case "11":
            verListaDeClientas(turnosDelDia);
            break;
        case "12":
            verTiempoYCaja(turnosDelDia);
            break;
        case "0":
        case null:
            continuar = false;
            break;
        default:
            console.log("❌ Opción no válida.");
            alert("❌ Opción no válida. Elige un número del 0 al 12.");
            break;
    }
} while (continuar);

// ==================== CIERRE ====================
mostrarTurnos(turnosDelDia);
mostrarResumen();
console.log("👋 Simulador finalizado.");
alert("Gracias por usar el sistema de turnos. ¡Hasta luego!");
