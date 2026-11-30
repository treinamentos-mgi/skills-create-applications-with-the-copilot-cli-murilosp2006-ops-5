#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js, sem dependências externas.
 *
 * Operações suportadas:
 *   add       - adição        (a + b)
 *   subtract  - subtração     (a - b)
 *   multiply  - multiplicação (a × b)
 *   divide    - divisão       (a ÷ b); divisão por zero gera erro
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Exemplo: node src/calculator.js add 2 3  ->  5
 */

function addition(a, b) {
  return a + b;
}

function subtraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de um número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
};

function calculate(operation, a, b) {
  const fn = operations[operation];
  if (!fn) {
    throw new Error(
      `Operação desconhecida: "${operation}". Use: ${Object.keys(operations).join(', ')}.`
    );
  }
  return fn(a, b);
}

function main(args) {
  if (args.length !== 3) {
    throw new Error('Uso: node src/calculator.js <add|subtract|multiply|divide> <número1> <número2>');
  }
  const [operation, rawA, rawB] = args;
  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error('Argumentos inválidos: informe dois números válidos.');
  }
  return calculate(operation, a, b);
}

if (require.main === module) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { calculate, addition, subtraction, multiplication, division, modulo, power, squareRoot };
