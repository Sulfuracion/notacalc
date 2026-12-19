// NotaCalc · Interfaz.
// Todo el contenido que escribe el usuario se muestra con textContent, nunca con innerHTML,
// para que un nombre con etiquetas HTML se vea como texto y no se ejecute.
//
// Estado de esta base: asignaturas y evaluaciones (HU1), media ponderada (HU2), aviso de pesos (HU3) y nota necesaria (HU4).

import {
  LONGITUD_MAX_NOMBRE,
  NOTA_APROBADO,
  NOTA_MAX,
  PESO_TOTAL,
  diferenciaPesos,
  formatear,
  mediaPonderada,
  notaAcumulada,
  notaNecesaria,
  pesoPendiente,
  pesosSuman100,
  redondear,
  sumaPesos,
  validarNombre,
  validarNota,
  validarPeso,
} from './calc.js';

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

/** Formatea un número para mostrarlo en campos y porcentajes con coma decimal. */
function formatearNumeroEntrada(valor) {
  return String(valor).replace('.', ',');
}

/** Formatea un porcentaje redondeado a dos decimales sin ceros sobrantes: 80 -> «80 %», 75.5 -> «75,5 %». */
function formatearPorcentaje(valor) {
  const redondeado = redondear(valor, 2);
  return `${formatearNumeroEntrada(redondeado === 0 ? 0 : redondeado)} %`;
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

// ---------------------------------------------------------------------------
// Resumen
// ---------------------------------------------------------------------------

function crearDatoResumen(etiqueta, valor) {
  const grupo = crear('div');
  grupo.append(
    crear('dt', { texto: etiqueta }),
    crear('dd', { texto: valor }),
  );
  return grupo;
}

function crearMensajeNotaNecesaria(evaluaciones) {
  const resultado = notaNecesaria(evaluaciones);
  const pendienteTexto = formatearPorcentaje(pesoPendiente(evaluaciones));

  switch (resultado.estado) {
    case 'pesos-invalidos':
      return crear('p', {
        texto: `Cuando los pesos sumen ${PESO_TOTAL} % verás aquí la nota que necesitas para aprobar.`,
        clase: 'mensaje mensaje-neutro',
      });
    case 'posible':
      return crear('p', {
        texto: `Para aprobar necesitas un ${formatear(resultado.nota)} de media en el ${pendienteTexto} que queda.`,
        clase: 'mensaje mensaje-info',
      });
    case 'asegurada':
      return crear('p', {
        texto: `Ya tienes el aprobado asegurado, saques lo que saques en el ${pendienteTexto} que queda.`,
        clase: 'mensaje mensaje-bien',
      });
    case 'imposible':
      return crear('p', {
        texto: `Ya no es posible llegar al ${NOTA_APROBADO}: haría falta un ${formatear(resultado.nota)} de media en el ${pendienteTexto} que queda.`,
        clase: 'mensaje mensaje-mal',
      });
    case 'aprobada':
      return crear('p', {
        texto: `Asignatura aprobada con un ${formatear(resultado.nota)}.`,
        clase: 'mensaje mensaje-bien',
      });
    case 'suspensa':
      return crear('p', {
        texto: `Asignatura suspensa con un ${formatear(resultado.nota)}.`,
        clase: 'mensaje mensaje-mal',
      });
    default:
      return null;
  }
}

function pintarResumen(contenedor, asignatura) {
  if (asignatura.evaluaciones.length === 0) {
    contenedor.replaceChildren();
    return;
  }

  const media = mediaPonderada(asignatura.evaluaciones);
  const totalPesos = sumaPesos(asignatura.evaluaciones);
  const pesosCompletos = pesosSuman100(asignatura.evaluaciones);

  const listaDatos = crear('dl', { clase: 'datos' });
  listaDatos.append(
    crearDatoResumen(
      'Media ponderada',
      media === null ? 'Sin notas todavía' : formatear(media),
    ),
  );
  if (pesosCompletos) {
    const acumulada = notaAcumulada(asignatura.evaluaciones);
    listaDatos.append(
      crearDatoResumen(
        'Nota acumulada',
        `${formatear(acumulada)} de ${NOTA_MAX}`,
      ),
    );
  }
  listaDatos.append(
    crearDatoResumen('Suma de pesos', formatearPorcentaje(totalPesos)),
  );

  const elementos = [listaDatos];

  if (!pesosCompletos) {
    const diferencia = diferenciaPesos(asignatura.evaluaciones);
    const sumaTexto = formatearPorcentaje(totalPesos);
    const diferenciaTexto = formatearPorcentaje(Math.abs(diferencia));
    const textoAviso =
      diferencia > 0 || (diferencia === 0 && totalPesos < PESO_TOTAL)
        ? `Los pesos suman ${sumaTexto}: falta un ${diferenciaTexto} por repartir para llegar al ${PESO_TOTAL} %.`
        : `Los pesos suman ${sumaTexto}: sobra un ${diferenciaTexto} respecto al ${PESO_TOTAL} %.`;

    const avisoPesos = crear('p', {
      texto: textoAviso,
      clase: 'mensaje mensaje-aviso',
    });
    elementos.push(avisoPesos);
  }

  const mensajeNota = crearMensajeNotaNecesaria(asignatura.evaluaciones);
  if (mensajeNota) elementos.push(mensajeNota);

  contenedor.replaceChildren(...elementos);
}

// ---------------------------------------------------------------------------
// Evaluaciones
// ---------------------------------------------------------------------------

function eliminarEvaluacion(idAsignatura, idEvaluacion) {
  const asignatura = estado.asignaturas.find((item) => item.id === idAsignatura);
  if (!asignatura) return;
  asignatura.evaluaciones = asignatura.evaluaciones.filter(
    (evaluacion) => evaluacion.id !== idEvaluacion,
  );
  pintarLista();
  document.querySelector(`#eval-nombre-${idAsignatura}`)?.focus();
}

function crearFilaEvaluacion(asignatura, evaluacion, alCambiarNota) {
  const fila = crear('tr');
  const idCampoNota = `nota-${evaluacion.id}`;
  const idErrorNota = `error-nota-${evaluacion.id}`;

  const celdaNombre = crear('th', {
    texto: evaluacion.nombre,
    atributos: { scope: 'row' },
  });

  const celdaPeso = crear('td', {
    texto: `${formatearNumeroEntrada(evaluacion.peso)} %`,
  });

  const celdaNota = crear('td');
  const etiquetaNota = crear('label', {
    texto: `Nota de ${evaluacion.nombre}`,
    clase: 'solo-lectores',
    atributos: { for: idCampoNota },
  });
  const inputNota = crear('input', {
    clase: 'campo-nota',
    atributos: {
      id: idCampoNota,
      type: 'text',
      inputmode: 'decimal',
      autocomplete: 'off',
      placeholder: 'Pendiente',
    },
  });
  inputNota.value = evaluacion.nota === null ? '' : formatearNumeroEntrada(evaluacion.nota);

  const errorNota = crear('p', {
    clase: 'error',
    atributos: { id: idErrorNota, role: 'alert', hidden: '' },
  });

  inputNota.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
      evento.preventDefault();
      inputNota.blur();
    }
  });

  inputNota.addEventListener('input', () => {
    if (/^\d+[.,]$/.test(inputNota.value.trim())) return;
    const resultado = validarNota(inputNota.value);
    if (!resultado.ok) {
      inputNota.setAttribute('aria-invalid', 'true');
      inputNota.setAttribute('aria-describedby', idErrorNota);
      mostrarError(errorNota, resultado.error);
      return;
    }
    inputNota.removeAttribute('aria-invalid');
    inputNota.removeAttribute('aria-describedby');
    ocultarError(errorNota);
    evaluacion.nota = resultado.valor;
    alCambiarNota();
  });

  inputNota.addEventListener('change', () => {
    const resultado = validarNota(inputNota.value);
    if (!resultado.ok) {
      inputNota.setAttribute('aria-invalid', 'true');
      inputNota.setAttribute('aria-describedby', idErrorNota);
      mostrarError(errorNota, resultado.error);
      return;
    }
    inputNota.removeAttribute('aria-invalid');
    inputNota.removeAttribute('aria-describedby');
    ocultarError(errorNota);
    evaluacion.nota = resultado.valor;
    inputNota.value = resultado.valor === null ? '' : formatearNumeroEntrada(resultado.valor);
    alCambiarNota();
  });

  celdaNota.append(etiquetaNota, inputNota, errorNota);

  const celdaAcciones = crear('td');
  const botonEliminar = crear('button', {
    texto: 'Eliminar',
    clase: 'boton boton-secundario',
    atributos: {
      type: 'button',
      'aria-label': `Eliminar ${evaluacion.nombre}`,
    },
  });
  botonEliminar.addEventListener('click', () => eliminarEvaluacion(asignatura.id, evaluacion.id));
  celdaAcciones.append(botonEliminar);

  fila.append(celdaNombre, celdaPeso, celdaNota, celdaAcciones);
  return fila;
}

function crearTablaEvaluaciones(asignatura, alCambiarNota) {
  const contenedor = crear('div', { clase: 'tabla-contenedor' });
  if (asignatura.evaluaciones.length === 0) {
    contenedor.append(crear('p', {
      texto: 'Esta asignatura todavía no tiene evaluaciones.',
      clase: 'vacio',
    }));
    return contenedor;
  }

  const tabla = crear('table');
  tabla.append(crear('caption', {
    texto: `Evaluaciones de ${asignatura.nombre}`,
    clase: 'solo-lectores',
  }));

  const cabeceraTabla = crear('thead');
  const filaCabecera = crear('tr');
  for (const columna of ['Evaluación', 'Peso', 'Nota', 'Acciones']) {
    filaCabecera.append(crear('th', { texto: columna, atributos: { scope: 'col' } }));
  }
  cabeceraTabla.append(filaCabecera);

  const cuerpoTabla = crear('tbody');
  cuerpoTabla.append(
    ...asignatura.evaluaciones.map((evaluacion) =>
      crearFilaEvaluacion(asignatura, evaluacion, alCambiarNota),
    ),
  );

  tabla.append(cabeceraTabla, cuerpoTabla);
  contenedor.append(tabla);
  return contenedor;
}

function crearFormularioEvaluacion(asignatura) {
  const idNombre = `eval-nombre-${asignatura.id}`;
  const idPeso = `eval-peso-${asignatura.id}`;
  const idNota = `eval-nota-${asignatura.id}`;
  const idError = `error-eval-${asignatura.id}`;

  const formulario = crear('form', {
    clase: 'fila-formulario',
    atributos: { novalidate: '' },
  });

  const grupoNombre = crear('div', { clase: 'campo campo-ancho' });
  const inputNombre = crear('input', {
    atributos: {
      id: idNombre,
      name: 'nombre',
      type: 'text',
      maxlength: String(LONGITUD_MAX_NOMBRE),
      autocomplete: 'off',
      placeholder: 'Por ejemplo, Examen final',
    },
  });
  grupoNombre.append(
    crear('label', { texto: 'Evaluación', atributos: { for: idNombre } }),
    inputNombre,
  );

  const grupoPeso = crear('div', { clase: 'campo' });
  const inputPeso = crear('input', {
    atributos: {
      id: idPeso,
      name: 'peso',
      type: 'text',
      inputmode: 'decimal',
      autocomplete: 'off',
      placeholder: '40',
    },
  });
  grupoPeso.append(
    crear('label', { texto: 'Peso (%)', atributos: { for: idPeso } }),
    inputPeso,
  );

  const grupoNota = crear('div', { clase: 'campo' });
  const inputNota = crear('input', {
    atributos: {
      id: idNota,
      name: 'nota',
      type: 'text',
      inputmode: 'decimal',
      autocomplete: 'off',
      placeholder: '0 a 10',
    },
  });
  grupoNota.append(
    crear('label', { texto: 'Nota (opcional)', atributos: { for: idNota } }),
    inputNota,
  );

  const botonAnadir = crear('button', {
    texto: 'Añadir evaluación',
    clase: 'boton boton-principal',
    atributos: { type: 'submit' },
  });

  const errorFormulario = crear('p', {
    clase: 'error error-formulario',
    atributos: { id: idError, role: 'alert', hidden: '' },
  });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    for (const campo of [inputNombre, inputPeso, inputNota]) {
      campo.removeAttribute('aria-invalid');
      campo.removeAttribute('aria-describedby');
    }

    const nombre = validarNombre(inputNombre.value);
    const peso = validarPeso(inputPeso.value);
    const nota = validarNota(inputNota.value);

    const validaciones = [
      { resultado: nombre, campo: inputNombre },
      { resultado: peso, campo: inputPeso },
      { resultado: nota, campo: inputNota },
    ];

    const errores = [];
    let primerInvalido = null;
    for (const { resultado, campo } of validaciones) {
      if (!resultado.ok) {
        campo.setAttribute('aria-invalid', 'true');
        campo.setAttribute('aria-describedby', idError);
        errores.push(resultado.error);
        if (!primerInvalido) primerInvalido = campo;
      }
    }

    if (errores.length > 0) {
      mostrarError(errorFormulario, errores.join(' '));
      primerInvalido.focus();
      return;
    }

    ocultarError(errorFormulario);
    asignatura.evaluaciones.push({
      id: nuevoId(),
      nombre: nombre.valor,
      peso: peso.valor,
      nota: nota.valor,
    });
    pintarLista();
    document.querySelector(`#${idNombre}`)?.focus();
  });

  formulario.append(grupoNombre, grupoPeso, grupoNota, botonAnadir, errorFormulario);
  return formulario;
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

  // HU2, HU3 y HU4 · Media ponderada, nota acumulada, aviso de pesos y nota necesaria.
  const resumen = crear('div', { clase: 'resumen', atributos: { 'aria-live': 'polite' } });
  const actualizarResumen = () => pintarResumen(resumen, asignatura);

  const contenedorTabla = crearTablaEvaluaciones(asignatura, actualizarResumen);
  const formularioEvaluacion = crearFormularioEvaluacion(asignatura);
  actualizarResumen();

  tarjeta.append(cabecera, contenedorTabla, formularioEvaluacion, resumen);
  return tarjeta;
}

pintarLista();
