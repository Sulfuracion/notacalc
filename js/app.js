// NotaCalc · Interfaz.
// Todo el contenido que escribe el usuario se muestra con textContent, nunca con innerHTML,
// para que un nombre con etiquetas HTML se vea como texto y no se ejecute.
//
// Estado de esta base: se pueden añadir y eliminar asignaturas.
// Pendiente en el Sprint 1: evaluaciones (HU1), media (HU2), aviso de pesos (HU3) y nota necesaria (HU4).

import { validarNombre } from './calc.js';

// Estado de la aplicación. Vive solo en memoria (el guardado en el navegador es la HU6).
const estado = {
  asignaturas: [], // { id, nombre, evaluaciones: [{ id, nombre, peso, nota }] }
  siguienteId: 1,
};

const formAsignatura = document.querySelector('#form-asignatura');
const campoAsignatura = document.querySelector('#nombre-asignatura');
const errorAsignatura = document.querySelector('#error-asignatura');
const listaAsignaturas = document.querySelector('#lista-asignaturas');
const avisoSinAsignaturas = document.querySelector('#sin-asignaturas');

// ---------------------------------------------------------------------------
// Utilidades de DOM
// ---------------------------------------------------------------------------

/** Crea un elemento con texto y atributos. El texto se asigna siempre con textContent. */
function crear(etiqueta, { texto, clase, atributos } = {}) {
  const elemento = document.createElement(etiqueta);
  if (texto !== undefined) elemento.textContent = texto;
  if (clase) elemento.className = clase;
  for (const [nombre, valor] of Object.entries(atributos ?? {})) {
    elemento.setAttribute(nombre, valor);
  }
  return elemento;
}

function mostrarError(elemento, mensaje) {
  elemento.textContent = mensaje;
  elemento.hidden = false;
}

function ocultarError(elemento) {
  elemento.textContent = '';
  elemento.hidden = true;
}

function nuevoId() {
  const id = estado.siguienteId;
  estado.siguienteId += 1;
  return id;
}

// ---------------------------------------------------------------------------
// Asignaturas
// ---------------------------------------------------------------------------

formAsignatura.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const nombre = validarNombre(campoAsignatura.value);
  if (!nombre.ok) {
    mostrarError(errorAsignatura, nombre.error);
    campoAsignatura.focus();
    return;
  }
  ocultarError(errorAsignatura);
  estado.asignaturas.push({ id: nuevoId(), nombre: nombre.valor, evaluaciones: [] });
  formAsignatura.reset();
  pintarLista();
  campoAsignatura.focus();
});

function eliminarAsignatura(idAsignatura) {
  estado.asignaturas = estado.asignaturas.filter((asignatura) => asignatura.id !== idAsignatura);
  pintarLista();
  campoAsignatura.focus();
}

function pintarLista() {
  avisoSinAsignaturas.hidden = estado.asignaturas.length > 0;
  listaAsignaturas.replaceChildren(...estado.asignaturas.map(crearTarjeta));
}

function crearTarjeta(asignatura) {
  const tarjeta = crear('article', { clase: 'panel tarjeta' });
  const idTitulo = `asignatura-${asignatura.id}`;
  tarjeta.setAttribute('aria-labelledby', idTitulo);

  // Cabecera
  const cabecera = crear('div', { clase: 'tarjeta-cabecera' });
  cabecera.append(crear('h3', { texto: asignatura.nombre, atributos: { id: idTitulo } }));
  const botonEliminar = crear('button', {
    texto: 'Eliminar asignatura',
    clase: 'boton boton-secundario',
    atributos: { type: 'button' },
  });
  botonEliminar.addEventListener('click', () => eliminarAsignatura(asignatura.id));
  cabecera.append(botonEliminar);

  // HU1 · Aquí irán la tabla de evaluaciones y el formulario para añadirlas.
  const contenedorTabla = crear('div', { clase: 'tabla-contenedor' });
  contenedorTabla.append(crear('p', {
    texto: 'Esta asignatura todavía no tiene evaluaciones.',
    clase: 'vacio',
  }));

  // HU2, HU3 y HU4 · Aquí irán la media, el aviso de pesos y la nota necesaria.
  const resumen = crear('div', { clase: 'resumen', atributos: { 'aria-live': 'polite' } });

  tarjeta.append(cabecera, contenedorTabla, resumen);
  return tarjeta;
}

pintarLista();
