
import multiplicar, { dividir } from './multiplicacionDivision.js';
import { sumar, restar } from './sumaResta.js';

console.log('--- Ejercicios 9 y 10 ---');
console.log('Suma 5 + 3 =', sumar(5, 3));
console.log('Resta 5 - 3 =', restar(5, 3));
console.log('Multiplicación 5 * 3 =', multiplicar(5, 3));

try {
  const resultadoDivision = dividir(10, 0); // prueba de error
  console.log('División 10 / 0 =', resultadoDivision);
} catch (e) {
  console.error(`Error en división: ${e.message}`);
}
