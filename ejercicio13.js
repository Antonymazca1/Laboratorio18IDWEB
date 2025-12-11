const regexQuitarHTML = /<[^>]*>/g;

// Ejemplo:
const textoConHtml = '<h1>Hola</h1>';
const textoSinHtml = textoConHtml.replace(regexQuitarHTML, ''); // "Hola"