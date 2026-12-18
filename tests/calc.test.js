import { describe, expect, it } from 'vitest';
import {
  formatear,
  parseNumero,
  redondear,
  validarNombre,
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
