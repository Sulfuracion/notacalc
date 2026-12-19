import { describe, expect, it } from 'vitest';
import {
  formatear,
  parseNumero,
  redondear,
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
