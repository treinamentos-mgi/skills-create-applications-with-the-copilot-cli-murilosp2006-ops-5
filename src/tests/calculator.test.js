const path = require('path');
const { spawnSync } = require('child_process');
const { calculate } = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('addition', () => {
  test('2 + 3 = 5', () => expect(calculate('add', 2, 3)).toBe(5));
  test('negativos', () => expect(calculate('add', -2, -3)).toBe(-5));
  test('decimais', () => expect(calculate('add', 0.5, 0.25)).toBe(0.75));
  test('elemento neutro', () => expect(calculate('add', 7, 0)).toBe(7));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(calculate('subtract', 10, 4)).toBe(6));
  test('resultado negativo', () => expect(calculate('subtract', 4, 10)).toBe(-6));
  test('decimais', () => expect(calculate('subtract', 1.5, 0.5)).toBe(1));
  test('mesmo número resulta em zero', () => expect(calculate('subtract', 9, 9)).toBe(0));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(calculate('multiply', 45, 2)).toBe(90));
  test('por zero', () => expect(calculate('multiply', 8, 0)).toBe(0));
  test('sinais diferentes', () => expect(calculate('multiply', -3, 4)).toBe(-12));
  test('decimais', () => expect(calculate('multiply', 2.5, 4)).toBe(10));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(calculate('divide', 20, 5)).toBe(4));
  test('resultado decimal', () => expect(calculate('divide', 7, 2)).toBe(3.5));
  test('negativos', () => expect(calculate('divide', -9, 3)).toBe(-3));
  test('zero dividido por número', () => expect(calculate('divide', 0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => calculate('divide', 1, 0)).toThrow('Divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => calculate('divide', 0, 0)).toThrow('Divisão por zero');
  });
});

describe('operação desconhecida', () => {
  test('lança erro', () => {
    expect(() => calculate('pow', 2, 3)).toThrow('Operação desconhecida');
  });
});

describe('CLI', () => {
  test('imprime o resultado', () => {
    const r = run('add', '2', '3');
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe('5');
  });
  test('divisão por zero retorna erro', () => {
    const r = run('divide', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/Divisão por zero/);
  });
  test('número inválido', () => {
    const r = run('add', 'a', '2');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/inválidos/);
  });
  test('argumentos ausentes', () => {
    const r = run('add', '2');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/Uso:/);
  });
  test('operação desconhecida', () => {
    const r = run('pow', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/desconhecida/);
  });
});
