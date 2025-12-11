document.getElementById('btnCargar').addEventListener('click', () => {
  fetch('https://jsonplaceholder.typicode.com/users/2')
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
      }
      return response.json();
    })
    .then(usuario => {
      document.getElementById('nombre').textContent = usuario.name;
      document.getElementById('email').textContent = usuario.email;
      document.getElementById('ciudad').textContent = usuario.address.city;
    })
    .catch(error => {
      console.error('Ocurrió un error:', error.message);
    });
});