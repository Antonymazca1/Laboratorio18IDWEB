async function cargarUsuarios() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error('Error en la respuesta de la API');
    }

    const usuarios = await response.json();

    console.log('Nombres de los usuarios:');
    usuarios.forEach(user => {
      console.log(user.name);
    });
  } catch (error) {
    console.error('Ocurrió un error:', error.message);
  }
}

cargarUsuarios();