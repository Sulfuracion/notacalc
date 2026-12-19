// NotaCalc · Lógica de cálculo y validación.
// Funciones puras, sin acceso al DOM: cada una tiene sus tests en tests/calc.test.js.
//
// Modelo de datos
//   Evaluación: { id, nombre, peso, nota }
//     peso -> porcentaje sobre la nota final (mayor que 0 y como máximo 100)
//     nota -> número entre 0 y 10, o null si todavía no está calificada

export const NOTA_MIN = 0;
export const NOTA_MAX = 10;
export const NOTA_APROBADO = 5;
export const PESO_TOTAL = 100;
export const LONGITUD_MAX_NOMBRE = 60;

// ---------------------------------------------------------------------------
// Base · Entrada de datos
// ---------------------------------------------------------------------------

/**
 * Convierte un texto en número. Admite coma o punto como separador decimal.
 * Devuelve NaN si el texto no es un número positivo escrito con dígitos.
 */
export function parseNumero(texto) {
  if (typeof texto !== 'string') return NaN;
  const limpio = texto.trim();
  if (!/^\d+([.,]\d+)?$/.test(limpio)) return NaN;
  return Number(limpio.replace(',', '.'));
}

/** Valida el nombre de una asignatura o de una evaluación. */
export function validarNombre(texto) {
  const nombre = typeof texto === 'string' ? texto.trim() : '';
  if (nombre === '') {
    return { ok: false, error: 'Escribe un nombre.' };
  }
  if (nombre.length > LONGITUD_MAX_NOMBRE) {
    return { ok: false, error: `El nombre no puede superar los ${LONGITUD_MAX_NOMBRE} caracteres.` };
  }
  return { ok: true, valor: nombre };
}

// ---------------------------------------------------------------------------
// Base · Redondeo y formato
// ---------------------------------------------------------------------------

/** Redondea al número de decimales indicado, sin los fallos típicos de 1.005 -> 1. */
export function redondear(valor, decimales = 2) {
  const factor = 10 ** decimales;
  const escalado = Number((valor * factor).toFixed(8));
  return Math.round(escalado) / factor;
}

/** Devuelve el número como texto con coma decimal: 7.5 -> «7,50». */
export function formatear(valor, decimales = 2) {
  return redondear(valor, decimales).toFixed(decimales).replace('.', ',');
}

// ---------------------------------------------------------------------------
// HU1 · Validación de evaluaciones
// ---------------------------------------------------------------------------

/** Valida el peso de una evaluación (mayor que 0 y como máximo 100). */
export function validarPeso(texto) {
  const numero = parseNumero(texto);
  if (Number.isNaN(numero) || numero <= 0 || numero > PESO_TOTAL) {
    return {
      ok: false,
      error: `El peso debe ser un número mayor que 0 y como máximo ${PESO_TOTAL}.`,
    };
  }
  return { ok: true, valor: numero };
}

/** Valida la nota de una evaluación (entre 0 y 10, o vacía si está pendiente). */
export function validarNota(texto) {
  if (typeof texto === 'string' && texto.trim() === '') {
    return { ok: true, valor: null };
  }
  const numero = parseNumero(texto);
  if (Number.isNaN(numero) || numero < NOTA_MIN || numero > NOTA_MAX) {
    return {
      ok: false,
      error: `La nota debe ser un número entre ${NOTA_MIN} y ${NOTA_MAX}.`,
    };
  }
  return { ok: true, valor: numero };
}

// ---------------------------------------------------------------------------
// Pendiente · Sprint 1
// ---------------------------------------------------------------------------
// HU2 · mediaPonderada y notaAcumulada
// HU3 · sumaPesos, pesosSuman100 y diferenciaPesos
// HU4 · pesoPendiente, redondearArriba y notaNecesaria
