function cargarUsuario() {
  fetch('https://jsonplaceholder.typicode.com/users/10')
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
      }
      return response.json();
    })
    .then(usuario => {
      console.log('Nombre:', usuario.name);
      console.log('Username:', usuario.username);
      console.log('Email:', usuario.email);
    })
    .catch(error => {
      console.error('Ocurrió un error:', error.message);
    });
}

cargarUsuario();