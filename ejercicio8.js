document.getElementById('btnCargar').addEventListener('click', cargarUsuario);

async function cargarUsuario() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/2');
    if (!response.ok) {
      throw new Error('Error en la respuesta de la API');
    }

    const usuario = await response.json();
    document.getElementById('nombre').textContent = usuario.name;
    document.getElementById('email').textContent = usuario.email;
    document.getElementById('ciudad').textContent = usuario.address.city;
  } catch (error) {
    console.error('Ocurrió un error:', error.message);
  }
}