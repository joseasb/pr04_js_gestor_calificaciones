"use strict";
// activa el modo estricto que evita "errores silenciosos"
/*
  ==========================================================
  Gestor de calificaciones - Arrays
  Archivo: app.js (A COMPLETAR)
  ==========================================================
*/

/* ==========================================================
   1) ESTADO (array principal)
   ========================================================== */

/**
 * Array principal donde se almacenan todas las notas introducidas.
 * @type {number[]}
 */
let notas = []; // TODO: este array será el que uses en toda la práctica
let temporizadorMensaje = null;


/* ==========================================================
   2) REFERENCIAS AL DOM
   ========================================================== */

/**
 * Referencia al input numérico donde se introduce la nota.
 * @type {HTMLInputElement}
 */
const notaInput = document.querySelector("#notaInput")
/**         
 * Botón para añadir una nota.
 * @type {HTMLButtonElement}
 */
const btnAgregar = document.querySelector("#btnAgregar")
/**
 * Botón para ordenar de menor a mayor.
 * @type {HTMLButtonElement}
 */
const btnOrdenDesc = document.querySelector("#btnOrdenDesc")
/**
 * Botón para ordenar de mayor a menor.
 * @type {HTMLButtonElement}
 */
const btnOrdenAsc = document.querySelector("#btnOrdenAsc")
/**
 * Botón para limpiar todas las notas.
 * @type {HTMLButtonElement}
 */
const btnLimpiar = document.querySelector("#btnLimpiar")
/**
 * Lista (ul) donde se mostrarán las notas.
 * @type {HTMLUListElement}
 */
const listaNotas = document.querySelector("#listaNotas")
/**
 * Párrafo donde se mostrará el resumen.
 * @type {HTMLParagraphElement}
 */
const txtResumen = document.querySelector("#txtResumen")
/**
 * Párrafo donde se mostrarán mensajes de error.
 * @type {HTMLParagraphElement}
 */
const mensaje = document.querySelector("#mensaje")

/* ==========================================================
   3) INICIALIZACIÓN (eventos)
   ========================================================== */

/**
 * Función principal de inicio: registra eventos y pinta el estado inicial.
 * @returns {void}
 */
function init() {
  // TODO: registrar los eventos de los botones (click)
  // TODO: registrar el evento "Enter" en el input para que sea equivalente a añadir
  // TODO: pintar el estado inicial (lista + resumen) 
  // NO INICIAR LA FUNCION, "SOLO DEJARLA CONECTADA"

  btnAgregar.addEventListener("click", agregarNota);
  btnOrdenAsc.addEventListener("click", ordenarAsc);
  btnOrdenDesc.addEventListener("click", ordenarDesc);
  btnLimpiar.addEventListener("click", limpiarTodo);

  notaInput.addEventListener("keydown", pulsarEnter);

  /*
  notaInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();  // no hace falta, por buenas practicas
      accionAgregar();
    }
  });
  */

  render();

}

init();


function pulsarEnter(event) {
    if (event.key === "Enter") {
      event.preventDefault();  // no hace falta, por buenas practicas
      agregarNota();
    }
  }

/* ==========================================================
   4) FUNCIONALIDADES PRINCIPALES
   ========================================================== */

/**
 * Lee el valor del input, lo valida y si es correcto lo añade al array.
 * Después debe actualizar la interfaz.
 * @returns {void}
 */
function agregarNota() {
  // TODO: leer el valor del input
  // TODO: convertirlo a "número
  // TODO: validar que sea un número válido y esté entre 0 y 10
  // TODO: si hay error, mostrar mensaje y salir
  // TODO: si es correcto, hacer push al array "notas"
  // TODO: limpiar el input y devolver el foco al input
  // TODO: llamar a render()


    if (notaInput.value.trim() === "") {
      mostrarMensaje("ERROR. La nota no puede estar vacía...");
      return;
    }

    const nota = Number(notaInput.value);

    if (nota < 0 || nota > 10) {  
      mostrarMensaje("ERROR. La nota debe ser un valor entre 0 y 10");
      return;
    }

    notas.push(nota)

    notaInput.value = "";
    notaInput.focus();

    render();
}

/**
 * Ordena el array de notas de menor a mayor y actualiza la interfaz.
 * @returns {void}
 */
function ordenarAsc() {
  // TODO: ordenar el array de menor a mayor (recuerda que sort necesita comparador numérico)
  // TODO: llamar a render()
    notas.sort((a, b) => a - b); 
    render();
}

/**
 * Ordena el array de notas de mayor a menor y actualiza la interfaz.
 * @returns {void}
 */
function ordenarDesc() {
  // TODO: ordenar el array de mayor a menor
  // TODO: llamar a render()
  notas.sort((a, b) => b - a);
  render();
}

/**
 * Elimina todas las notas, reinicia la interfaz y deja el estado vacío.
 * @returns {void}
 */
function limpiarTodo() {
  // TODO: vaciar el array de notas
  notas.length = 0;
  // TODO: llamar a render()
  render();
}


/* ==========================================================
   5) PINTADO DE LA INTERFAZ (render)
   ========================================================== */

/**
 * Actualiza completamente la interfaz:
 * - lista de notas
 * - resumen
 * @returns {void}
 */
function render() {
  // TODO: llamar a pintarLista()
  pintarLista();
  // TODO: llamar a pintarResumen()
  pintarResumen();
}
                                 
/**
 * Pinta el contenido del array en la lista <ul>.
 * @returns {void}
 */
function pintarLista() {
  // TODO: vaciar listaNotas (innerHTML)
  listaNotas.textContent = "";

  // TODO: recorrer "notas" y crear un <li> por cada nota
  // TODO: añadir cada <li> al <ul>
  for (const nota of notas){
    const li = document.createElement("li");
    li.textContent = nota;
    listaNotas.appendChild(li);
  }                           
}

/**
 * Pinta el resumen en txtResumen:
 * - total
 * - media
 * - máximo
 * - mínimo
 * - aprobados
 * - suspensos
 * @returns {void}
 */
function pintarResumen() {
  // TODO: si no hay notas, mostrar "Aún no hay notas."
  if (notas.length === 0){
    txtResumen.textContent = "Aún no hay notas";
    return
  }
  // TODO: si hay notas, calcular todos los valores (media, max, min, etc.)
 const total = notas.length;
 const media = calcularMedia(notas);
 const max = calcularMax(notas);
 const min = calcularMin(notas);
 const aprobadas = contarAprobados(notas);
 const suspensos = total - aprobadas;

 const estadisticas = calcularEstadisticas
  // TODO: construir un texto resumen y asignarlo a txtResumen.textContent
  txtResumen.innerHTML = `
  <strong>Total de notas</strong><br>
  ${total}<br>
  <strong>Media de las notas</strong><br>
  ${media}<br>
  <trong>Maximos</strong><br>
  ${max}<br>
  <strong>Minimos</strong><br>
  ${min}<br>
  <strong>Total de aprobados</strong><br>
  ${aprobadas}<br>
  <strong>Total de suspensos</strong><br>
  ${suspensos}`

}


/* ==========================================================
   6) CÁLCULOS (funciones auxiliares con arrays)
   ========================================================== */

/**
 * Calcula la media de un array numérico.
 * @param {number[]} notas Array de números.
 * @returns {number} Media de los valores.
 */
function calcularMedia(notas) {
  // TODO: sumar todos los elementos y dividir entre array.length
  let suma = 0;

  for (const nota of notas) {
    suma += nota;
  }

  return suma / notas.length;

}

/**
 * Devuelve el valor máximo del array.
 * @param {number[]} array Array de números.
 * @returns {number} Valor máximo.
 */
function calcularMax(array) {
  // TODO: recorrer y guardar el máximo

  let max = array[0];

  for (const nota of array) {
    if (nota > max) {
      max = nota;
    }
  }

  for (let i = 0; i < notas.length; i++) {
    if (notas[i] > max) {
      max = notas[i];
    }
  }

  return max;
}

/**
 * Devuelve el valor mínimo del array.
 * @param {number[]} array Array de números.
 * @returns {number} Valor mínimo.
 */
function calcularMin(array) {
  // TODO: recorrer y guardar el mínimo

  let min = array[0];

  for (const nota of array) {
    if (nota < max) {
      min = nota;
    }
  }

  for (let i = 0; i < notas.length; i++) {
    if (notas[i] < min) {
      min -= notas[i];
    }
  }

  return min;
}

/**
 * Cuenta cuántas notas están aprobadas (>= 5).
 * @param {number[]} array Array de números.
 * @returns {number} Número de aprobados.
 */
function contarAprobados(array) {
  // TODO: recorrer y contar >= 5
   let aprobadas = array[5];

  for (const nota of array) {
    if (nota => 5) {
      aprobadas++ ;
    }
  }

  return aprobadas;
}


/* ==========================================================
   7) MENSAJES DE ERROR (sin alert)
   ========================================================== */

/**
 * Muestra un mensaje temporal en la web.
 * Debe desaparecer automáticamente después de unos segundos.
 * @param {string} texto Mensaje a mostrar.
 * @returns {void}
 */
function mostrarMensaje(texto) {
  // TODO: mostrar texto
  mensaje.textContent = texto; // escribe el mensaje en la pantalla 
  // TODO: programar que se borre después de X ms con setTimeout
  if (temporizadorMensaje !== null) {
  clearTimeout(temporizadorMensaje);
 }

  temporizadorMensaje = setTimeout(() => {
    limpiarMensaje();
  }, 3000);

  // TODO (opcional): si llega otro error antes de borrarse, evitar solapes
}

/**
 * Borra el mensaje actual de error.
 * @returns {void}
 */
function limpiarMensaje() {
  mensaje.textContent = "";
  temporizadorMensaje = null;

}