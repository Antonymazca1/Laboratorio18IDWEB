//  EJERCICIO 3 
function ejercicio3() {
  fetch('https://jsonplaceholder.typicode.com/users/10')
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
      }
      return response.json();
    })
    .then(usuario => {
      console.log('--- Ejercicio 3 ---');
      console.log('Nombre:', usuario.name);
      console.log('Username:', usuario.username);
      console.log('Email:', usuario.email);
    })
    .catch(error => {
      console.error('Ocurrió un error:', error.message);
    });
}

//  EJERCICIO 4 
async function ejercicio4() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/10');
    if (!response.ok) {
      throw new Error('Error en la respuesta de la API');
    }

    const usuario = await response.json();
    console.log('--- Ejercicio 4 ---');
    console.log('Nombre:', usuario.name);
    console.log('Username:', usuario.username);
    console.log('Email:', usuario.email);
  } catch (error) {
    console.error('Ocurrió un error:', error.message);
  }
}

//  EJERCICIO 5 
function ejercicio5() {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
      }
      return response.json();
    })
    .then(usuarios => {
      console.log('--- Ejercicio 5 ---');
      console.log('Nombres de los usuarios (promesas):');
      usuarios.forEach(user => {
        console.log(user.name);
      });
    })
    .catch(error => {
      console.error('Ocurrió un error:', error.message);
    });
}

//  EJERCICIO 6 
async function ejercicio6() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error('Error en la respuesta de la API');
    }

    const usuarios = await response.json();
    console.log('--- Ejercicio 6 ---');
    console.log('Nombres de los usuarios (async/await):');
    usuarios.forEach(user => {
      console.log(user.name);
    });
  } catch (error) {
    console.error('Ocurrió un error:', error.message);
  }
}

// EJERCICIO 7 
document.getElementById('btnCargar7').addEventListener('click', () => {
  fetch('https://jsonplaceholder.typicode.com/users/2')
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
      }
      return response.json();
    })
    .then(usuario => {
      document.getElementById('nombre7').textContent = usuario.name;
      document.getElementById('email7').textContent = usuario.email;
      document.getElementById('ciudad7').textContent = usuario.address.city;
    })
    .catch(error => {
      console.error('Ocurrió un error:', error.message);
    });
});

// EJERCICIO 8
document.getElementById('btnCargar8').addEventListener('click', cargarUsuario8);

async function cargarUsuario8() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/2');
    if (!response.ok) {
      throw new Error('Error en la respuesta de la API');
    }

    const usuario = await response.json();
    document.getElementById('nombre8').textContent = usuario.name;
    document.getElementById('email8').textContent = usuario.email;
    document.getElementById('ciudad8').textContent = usuario.address.city;
  } catch (error) {
    console.error('Ocurrió un error:', error.message);
  }
}

// EJERCICIOS 11 - 15 

// Ejercicio 11 
const regexPasswordFuerte = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;

// Ejercicio 12 
const regexUrlSegura = /\bhttps:\/\/[^\s]+/g;

// Ejercicio 13 
const regexQuitarHTML = /<[^>]*>/g;

// Ejercicio 14 
const regexSepararOraciones = /[.!?]+/;

// Ejercicio 15 
const regexFecha = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

// Función para probar todo en consola
function probarRegex() {
  console.log('--- Ejercicio 11: Password fuerte ---');
  console.log('Abc12345 ->', regexPasswordFuerte.test('Abc12345'));

  console.log('--- Ejercicio 12: URL segura ---');
  const textoUrls = 'Visita https://google.com y http://no-seguro.com';
  console.log(textoUrls.match(regexUrlSegura));

  console.log('--- Ejercicio 13: Quitar HTML ---');
  const html = '<h1>Hola</h1>';
  console.log(html.replace(regexQuitarHTML, ''));

  console.log('--- Ejercicio 14: Oraciones ---');
  const texto = 'Hola. Cómo estás? Bien!';
  const oraciones = texto
    .split(regexSepararOraciones)
    .filter(o => o.length > 0);
  console.log(oraciones);

  console.log('--- Ejercicio 15: Fecha dd/mm/yyyy ---');
  console.log('01/12/2025 ->', regexFecha.test('01/12/2025'));
  console.log('32/01/2025 ->', regexFecha.test('32/01/2025'));
}
