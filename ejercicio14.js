const regexSepararOraciones = /[.!?]+/;

// Ejemplo:
const texto = 'Hola. Cómo estás? Bien!';
const oraciones = texto.split(regexSepararOraciones).filter(o => o.length > 0);

console.log(oraciones); // ["Hola", " Cómo estás", " Bien"]