const regexFecha = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

// Ejemplos:
console.log(regexFecha.test('01/12/2025')); // true
console.log(regexFecha.test('32/01/2025')); // false