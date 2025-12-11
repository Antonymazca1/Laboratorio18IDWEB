function cargarUsuarios() {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
      }
      return response.json();
    })
    .then(usuarios => {
      console.log('Nombres de los usuarios:');
      usuarios.forEach(user => {
        console.log(user.name);
      });
    })
    .catch(error => {
      console.error('Ocurrió un error:', error.message);
    });
}

cargarUsuarios();