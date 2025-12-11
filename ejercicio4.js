async function cargarUsuario() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/10');
    if (!response.ok) {
      throw new Error('Error en la respuesta de la API');
    }

    const usuario = await response.json();
    console.log('Nombre:', usuario.name);
    console.log('Username:', usuario.username);
    console.log('Email:', usuario.email);
  } catch (error) {
    console.error('Ocurrió un error:', error.message);
  }
}

cargarUsuario();