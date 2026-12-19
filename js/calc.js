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
const TOLERANCIA_PESOS = 0.000001;
const TOLERANCIA_NOTA = 0.000001;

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
// HU2 · Media ponderada y nota acumulada
// ---------------------------------------------------------------------------

function tienePesoValido(evaluacion) {
  return (
    evaluacion !== null &&
    typeof evaluacion === 'object' &&
    typeof evaluacion.peso === 'number' &&
    Number.isFinite(evaluacion.peso) &&
    evaluacion.peso > 0
  );
}

function estaCalificada(evaluacion) {
  return (
    tienePesoValido(evaluacion) &&
    typeof evaluacion.nota === 'number' &&
    Number.isFinite(evaluacion.nota)
  );
}

/**
 * Calcula la media ponderada contando solo las evaluaciones con nota.
 * Devuelve null si no hay ninguna evaluación calificada (0 cuenta como nota).
 */
export function mediaPonderada(evaluaciones) {
  if (!Array.isArray(evaluaciones)) return null;
  const calificadas = evaluaciones.filter(estaCalificada);
  const totalPesos = sumaPesos(calificadas);
  if (totalPesos === 0) return null;
  let sumaPonderada = 0;
  for (const evaluacion of calificadas) {
    sumaPonderada += evaluacion.nota * evaluacion.peso;
  }
  return sumaPonderada / totalPesos;
}

/**
 * Calcula la nota acumulada sobre 10 contando solo las evaluaciones con nota.
 * Devuelve 0 si todavía no hay ninguna evaluación calificada.
 */
export function notaAcumulada(evaluaciones) {
  if (!Array.isArray(evaluaciones)) return 0;
  let sumaPonderada = 0;
  for (const evaluacion of evaluaciones) {
    if (!estaCalificada(evaluacion)) continue;
    sumaPonderada += evaluacion.nota * evaluacion.peso;
  }
  return sumaPonderada / PESO_TOTAL;
}

// ---------------------------------------------------------------------------
// HU3 · Comprobación de pesos
// ---------------------------------------------------------------------------

/** Suma los pesos de todas las evaluaciones. Con una lista vacía devuelve 0. */
export function sumaPesos(evaluaciones) {
  if (!Array.isArray(evaluaciones)) return 0;
  let total = 0;
  for (const evaluacion of evaluaciones) {
    if (!tienePesoValido(evaluacion)) continue;
    total += evaluacion.peso;
  }
  return total;
}

/**
 * Comprueba si los pesos suman 100 % con tolerancia para decimales.
 * Con una lista vacía devuelve false.
 */
export function pesosSuman100(evaluaciones) {
  if (!Array.isArray(evaluaciones) || evaluaciones.length === 0) return false;
  return Math.abs(sumaPesos(evaluaciones) - PESO_TOTAL) <= TOLERANCIA_PESOS;
}

/**
 * Devuelve 100 menos la suma de los pesos, redondeado a dos decimales.
 * Positivo si falta peso por repartir y negativo si sobra.
 */
export function diferenciaPesos(evaluaciones) {
  const diferencia = redondear(PESO_TOTAL - sumaPesos(evaluaciones), 2);
  return diferencia === 0 ? 0 : diferencia;
}

// ---------------------------------------------------------------------------
// HU4 · Nota necesaria para aprobar
// ---------------------------------------------------------------------------

/** Suma los pesos de las evaluaciones que todavía no tienen nota. */
export function pesoPendiente(evaluaciones) {
  if (!Array.isArray(evaluaciones)) return 0;
  let total = 0;
  for (const evaluacion of evaluaciones) {
    if (!tienePesoValido(evaluacion) || estaCalificada(evaluacion)) continue;
    total += evaluacion.peso;
  }
  return total;
}

/**
 * Redondea siempre hacia arriba al número de decimales indicado,
 * evitando que un error de coma flotante suba un valor exacto.
 */
export function redondearArriba(valor, decimales = 2) {
  const factor = 10 ** decimales;
  const escalado = Number((valor * factor).toFixed(8));
  const resultado = Math.ceil(escalado) / factor;
  return resultado === 0 ? 0 : resultado;
}

/**
 * Calcula qué nota media hace falta en lo pendiente para llegar al objetivo.
 * Devuelve { estado, nota }.
 */
export function notaNecesaria(evaluaciones, objetivo = NOTA_APROBADO) {
  if (!pesosSuman100(evaluaciones)) {
    return { estado: 'pesos-invalidos', nota: null };
  }

  const pendiente = pesoPendiente(evaluaciones);
  const acumulada = notaAcumulada(evaluaciones);

  if (pendiente <= TOLERANCIA_PESOS) {
    const notaFinal = redondear(acumulada, 2);
    if (notaFinal + TOLERANCIA_NOTA >= objetivo) {
      return { estado: 'aprobada', nota: notaFinal };
    }
    return { estado: 'suspensa', nota: notaFinal };
  }

  const necesaria = ((objetivo - acumulada) * PESO_TOTAL) / pendiente;

  if (necesaria <= TOLERANCIA_NOTA) {
    return { estado: 'asegurada', nota: 0 };
  }

  if (necesaria > NOTA_MAX + TOLERANCIA_NOTA) {
    return { estado: 'imposible', nota: redondearArriba(necesaria) };
  }

  return { estado: 'posible', nota: Math.min(NOTA_MAX, redondearArriba(necesaria)) };
}
