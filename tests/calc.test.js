import { describe, expect, it } from 'vitest';
import {
  diferenciaPesos,
  formatear,
  mediaPonderada,
  notaAcumulada,
  notaNecesaria,
  parseNumero,
  pesoPendiente,
  pesosSuman100,
  redondear,
  redondearArriba,
  sumaPesos,
  validarNombre,
  validarNota,
  validarPeso,
} from '../js/calc.js';

describe('Base · parseNumero', () => {
  it('acepta enteros y decimales con punto o con coma', () => {
    expect(parseNumero('7')).toBe(7);
    expect(parseNumero('7.5')).toBe(7.5);
    expect(parseNumero('7,5')).toBe(7.5);
    expect(parseNumero('  10  ')).toBe(10);
  });

  it('devuelve NaN con texto que no es un número', () => {
    for (const texto of ['', ' ', 'abc', '7,5,1', '-3', '1e3', '5.', ',5', '5 0']) {
      expect(parseNumero(texto)).toBeNaN();
    }
  });

  it('devuelve NaN si no recibe un texto', () => {
    expect(parseNumero(undefined)).toBeNaN();
    expect(parseNumero(null)).toBeNaN();
    expect(parseNumero(7)).toBeNaN();
  });
});

describe('Base · validarNombre', () => {
  it('acepta un nombre y le quita los espacios sobrantes', () => {
    expect(validarNombre('  Gestión de proyectos ')).toEqual({ ok: true, valor: 'Gestión de proyectos' });
  });

  it('rechaza un nombre vacío', () => {
    expect(validarNombre('').ok).toBe(false);
    expect(validarNombre('   ').ok).toBe(false);
    expect(validarNombre(undefined).ok).toBe(false);
  });

  it('rechaza un nombre de más de 60 caracteres y acepta uno de 60', () => {
    expect(validarNombre('a'.repeat(60)).ok).toBe(true);
    expect(validarNombre('a'.repeat(61)).ok).toBe(false);
  });

  it('trata el HTML como texto normal, sin interpretarlo', () => {
    const resultado = validarNombre('<img src=x onerror=alert(1)>');
    expect(resultado).toEqual({ ok: true, valor: '<img src=x onerror=alert(1)>' });
  });
});

describe('Base · redondear y formatear', () => {
  it('redondea a dos decimales sin errores de coma flotante', () => {
    expect(redondear(1.005)).toBe(1.01);
    expect(redondear(2.675)).toBe(2.68);
    expect(redondear(0.1 + 0.2)).toBe(0.3);
    expect(redondear(4.994)).toBe(4.99);
    expect(redondear(4.995)).toBe(5);
  });

  it('permite elegir el número de decimales', () => {
    expect(redondear(7.25, 1)).toBe(7.3);
    expect(redondear(7.4, 0)).toBe(7);
  });

  it('formatea con coma decimal y dos decimales', () => {
    expect(formatear(7.5)).toBe('7,50');
    expect(formatear(10)).toBe('10,00');
    expect(formatear(6.666666)).toBe('6,67');
    expect(formatear(80, 0)).toBe('80');
  });
});

describe('HU1 · validarPeso', () => {
  it('acepta pesos mayores que 0 y hasta 100 con punto o coma', () => {
    expect(validarPeso('40')).toEqual({ ok: true, valor: 40 });
    expect(validarPeso('33,33')).toEqual({ ok: true, valor: 33.33 });
    expect(validarPeso('33.33')).toEqual({ ok: true, valor: 33.33 });
    expect(validarPeso('100')).toEqual({ ok: true, valor: 100 });
  });

  it('rechaza pesos no válidos o fuera de rango', () => {
    for (const texto of ['0', '-10', '100,01', '150', '', 'mucho']) {
      const resultado = validarPeso(texto);
      expect(resultado.ok).toBe(false);
      expect(typeof resultado.error).toBe('string');
      expect(resultado.error.length).toBeGreaterThan(0);
    }
  });
});

describe('HU1 · validarNota', () => {
  it('acepta notas entre 0 y 10 con punto o coma', () => {
    expect(validarNota('0')).toEqual({ ok: true, valor: 0 });
    expect(validarNota('7,25')).toEqual({ ok: true, valor: 7.25 });
    expect(validarNota('7.25')).toEqual({ ok: true, valor: 7.25 });
    expect(validarNota('10')).toEqual({ ok: true, valor: 10 });
  });

  it('devuelve null cuando la nota está vacía o solo tiene espacios', () => {
    expect(validarNota('')).toEqual({ ok: true, valor: null });
    expect(validarNota('   ')).toEqual({ ok: true, valor: null });
  });

  it('rechaza notas fuera de rango o no numéricas', () => {
    for (const texto of ['10,01', '11', '-1', 'ocho']) {
      const resultado = validarNota(texto);
      expect(resultado.ok).toBe(false);
      expect(typeof resultado.error).toBe('string');
      expect(resultado.error.length).toBeGreaterThan(0);
    }
  });
});

describe('HU2 · mediaPonderada', () => {
  it('calcula la media ponderada cuando todas las evaluaciones tienen nota', () => {
    expect(mediaPonderada([
      { peso: 40, nota: 6 },
      { peso: 60, nota: 8 },
    ])).toBeCloseTo(7.2);

    expect(mediaPonderada([
      { peso: 50, nota: 4 },
      { peso: 50, nota: 9 },
    ])).toBeCloseTo(6.5);
  });

  it('ignora las evaluaciones pendientes (nota null)', () => {
    expect(mediaPonderada([
      { peso: 20, nota: 8 },
      { peso: 30, nota: 6 },
      { peso: 50, nota: null },
    ])).toBeCloseTo(6.8);
  });

  it('devuelve null si no hay evaluaciones o ninguna tiene nota', () => {
    expect(mediaPonderada([])).toBeNull();
    expect(mediaPonderada([
      { peso: 40, nota: null },
      { peso: 60, nota: null },
    ])).toBeNull();
  });

  it('cuenta una nota de 0 como calificada', () => {
    expect(mediaPonderada([
      { peso: 50, nota: 0 },
      { peso: 50, nota: 10 },
    ])).toBeCloseTo(5);
  });
});

describe('HU2 · notaAcumulada', () => {
  it('calcula los puntos conseguidos sobre 10 ignorando las pendientes', () => {
    expect(notaAcumulada([
      { peso: 20, nota: 8 },
      { peso: 30, nota: 6 },
      { peso: 50, nota: null },
    ])).toBeCloseTo(3.4);
  });

  it('devuelve 0 si no hay evaluaciones o ninguna tiene nota', () => {
    expect(notaAcumulada([])).toBe(0);
    expect(notaAcumulada([
      { peso: 40, nota: null },
      { peso: 60, nota: null },
    ])).toBe(0);
  });
});

describe('HU3 · sumaPesos', () => {
  it('devuelve 0 con una lista vacía', () => {
    expect(sumaPesos([])).toBe(0);
  });

  it('suma los pesos de todas las evaluaciones', () => {
    expect(sumaPesos([
      { peso: 40, nota: null },
      { peso: 35.5, nota: null },
    ])).toBe(75.5);
  });
});

describe('HU3 · pesosSuman100', () => {
  it('devuelve true cuando los pesos suman 100 (con tolerancia para decimales)', () => {
    expect(pesosSuman100([
      { peso: 40, nota: null },
      { peso: 60, nota: null },
    ])).toBe(true);

    expect(pesosSuman100([
      { peso: 33.33, nota: null },
      { peso: 33.33, nota: null },
      { peso: 33.34, nota: null },
    ])).toBe(true);

    expect(pesosSuman100([
      { peso: 10, nota: null },
      { peso: 20, nota: null },
      { peso: 70, nota: null },
    ])).toBe(true);
  });

  it('devuelve false con lista vacía o cuando no suman 100', () => {
    expect(pesosSuman100([])).toBe(false);

    expect(pesosSuman100([
      { peso: 40, nota: null },
      { peso: 40, nota: null },
    ])).toBe(false);

    expect(pesosSuman100([
      { peso: 60, nota: null },
      { peso: 60, nota: null },
    ])).toBe(false);

    expect(pesosSuman100([
      { peso: 33.3, nota: null },
      { peso: 33.3, nota: null },
      { peso: 33.3, nota: null },
    ])).toBe(false);
  });
});

describe('HU3 · diferenciaPesos', () => {
  it('devuelve 100 menos la suma redondeada a dos decimales', () => {
    expect(diferenciaPesos([
      { peso: 40, nota: null },
      { peso: 40, nota: null },
    ])).toBe(20);

    expect(diferenciaPesos([
      { peso: 60, nota: null },
      { peso: 60, nota: null },
    ])).toBe(-20);

    expect(diferenciaPesos([
      { peso: 33.3, nota: null },
      { peso: 33.3, nota: null },
      { peso: 33.3, nota: null },
    ])).toBe(0.1);

    expect(diferenciaPesos([
      { peso: 40, nota: null },
      { peso: 60, nota: null },
    ])).toBe(0);
  });
});

describe('HU4 · pesoPendiente', () => {
  it('suma los pesos de las evaluaciones sin nota', () => {
    expect(pesoPendiente([
      { peso: 20, nota: 8 },
      { peso: 30, nota: null },
      { peso: 50, nota: null },
    ])).toBe(80);
  });

  it('devuelve 0 cuando todo está calificado', () => {
    expect(pesoPendiente([
      { peso: 40, nota: 6 },
      { peso: 60, nota: 8 },
    ])).toBe(0);
  });
});

describe('HU4 · redondearArriba', () => {
  it('redondea siempre hacia arriba sin subir valores exactos por coma flotante', () => {
    expect(redondearArriba(6.661)).toBe(6.67);
    expect(redondearArriba(6.67)).toBe(6.67);
    expect(redondearArriba(3.3333333)).toBe(3.34);
    expect(redondearArriba(5)).toBe(5);
  });
});

describe('HU4 · notaNecesaria', () => {
  it('devuelve pesos-invalidos si los pesos no suman 100 o la lista está vacía', () => {
    expect(notaNecesaria([
      { peso: 40, nota: 6 },
      { peso: 40, nota: null },
    ])).toEqual({ estado: 'pesos-invalidos', nota: null });

    expect(notaNecesaria([
      { peso: 60, nota: 6 },
      { peso: 60, nota: null },
    ])).toEqual({ estado: 'pesos-invalidos', nota: null });

    expect(notaNecesaria([])).toEqual({ estado: 'pesos-invalidos', nota: null });
  });

  it('calcula la nota necesaria cuando es posible llegar al objetivo', () => {
    expect(notaNecesaria([
      { peso: 50, nota: 6 },
      { peso: 50, nota: null },
    ])).toEqual({ estado: 'posible', nota: 4 });

    expect(notaNecesaria([
      { peso: 30, nota: null },
      { peso: 70, nota: null },
    ])).toEqual({ estado: 'posible', nota: 5 });

    expect(notaNecesaria([
      { peso: 20, nota: 5 },
      { peso: 20, nota: 0 },
      { peso: 60, nota: null },
    ])).toEqual({ estado: 'posible', nota: 6.67 });

    expect(notaNecesaria([
      { peso: 50, nota: 5 },
      { peso: 25, nota: 0 },
      { peso: 25, nota: null },
    ])).toEqual({ estado: 'posible', nota: 10 });
  });

  it('devuelve asegurada con nota 0 cuando la nota necesaria es 0 o menos', () => {
    expect(notaNecesaria([
      { peso: 60, nota: 9 },
      { peso: 40, nota: null },
    ])).toEqual({ estado: 'asegurada', nota: 0 });

    expect(notaNecesaria([
      { peso: 50, nota: 10 },
      { peso: 50, nota: null },
    ])).toEqual({ estado: 'asegurada', nota: 0 });
  });

  it('devuelve imposible con la nota redondeada hacia arriba si hace falta más de un 10', () => {
    expect(notaNecesaria([
      { peso: 80, nota: 2 },
      { peso: 20, nota: null },
    ])).toEqual({ estado: 'imposible', nota: 17 });
  });

  it('devuelve aprobada o suspensa cuando no queda nada pendiente', () => {
    expect(notaNecesaria([
      { peso: 40, nota: 6 },
      { peso: 60, nota: 8 },
    ])).toEqual({ estado: 'aprobada', nota: 7.2 });

    expect(notaNecesaria([
      { peso: 50, nota: 5 },
      { peso: 50, nota: 5 },
    ])).toEqual({ estado: 'aprobada', nota: 5 });

    expect(notaNecesaria([
      { peso: 40, nota: 3 },
      { peso: 60, nota: 5 },
    ])).toEqual({ estado: 'suspensa', nota: 4.2 });

    expect(notaNecesaria([
      { peso: 100, nota: 4.99 },
    ])).toEqual({ estado: 'suspensa', nota: 4.99 });

    expect(notaNecesaria([
      { peso: 50, nota: 4.99 },
      { peso: 50, nota: 5 },
    ])).toEqual({ estado: 'aprobada', nota: 5 });
  });

  it('admite un objetivo distinto de 5', () => {
    expect(notaNecesaria([
      { peso: 50, nota: 6 },
      { peso: 50, nota: null },
    ], 7)).toEqual({ estado: 'posible', nota: 8 });
  });
});
