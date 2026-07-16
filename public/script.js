const formularioMascota = document.getElementById('formularioMascota');
const mensaje = document.getElementById('mensaje');
const resultados = document.getElementById('resultados');

formularioMascota.addEventListener('submit', async (event) => {
  event.preventDefault();

  const nombre = document.getElementById('nombre').value;
  const rut = document.getElementById('rut').value;

  try {
    const respuesta = await axios.post('/api/mascotas', {
      nombre,
      rut
    });

    mensaje.textContent = respuesta.data.mensaje;
    resultados.innerHTML = '';

    formularioMascota.reset();
  } catch (error) {
    if (error.response) {
      mensaje.textContent = error.response.data.mensaje;
    } else {
      mensaje.textContent = 'Ocurrió un error al registrar la mascota';
    }
  }
});

const botonMostrarTodas = document.getElementById('botonMostrarTodas');

botonMostrarTodas.addEventListener('click', async () => {
  try {
    const respuesta = await axios.get('/api/mascotas');

    mensaje.textContent = 'Mascotas registradas:';
    resultados.innerHTML = '';

    respuesta.data.forEach(mascota => {
      resultados.innerHTML += `
        <p>
          <strong>Nombre:</strong> ${mascota.nombre}<br>
          <strong>RUT del dueño:</strong> ${mascota.rut}
        </p>
      `;
    });
  } catch (error) {
    mensaje.textContent = 'Ocurrió un error al obtener las mascotas';
    resultados.innerHTML = '';
  }
});

const botonBuscarNombre = document.getElementById('botonBuscarNombre');

botonBuscarNombre.addEventListener('click', async () => {
  const nombre = document.getElementById('buscarNombre').value;

  if (!nombre) {
    mensaje.textContent = 'Debes ingresar el nombre de una mascota';
    resultados.innerHTML = '';
    return;
  }

  try {
    const respuesta = await axios.get('/api/mascotas', {
      params: {
        nombre
      }
    });

    const mascota = respuesta.data;

    mensaje.textContent = 'Mascota encontrada:';
    resultados.innerHTML = `
      <p>
        <strong>Nombre:</strong> ${mascota.nombre}<br>
        <strong>RUT del dueño:</strong> ${mascota.rut}
      </p>
    `;
  } catch (error) {
    if (error.response) {
      mensaje.textContent = error.response.data.mensaje;
    } else {
      mensaje.textContent = 'Ocurrió un error al buscar la mascota';
    }

    resultados.innerHTML = '';
  }
});

const botonBuscarRut = document.getElementById('botonBuscarRut');

botonBuscarRut.addEventListener('click', async () => {
  const rut = document.getElementById('buscarRut').value;

  if (!rut) {
    mensaje.textContent = 'Debes ingresar el RUT del dueño';
    resultados.innerHTML = '';
    return;
  }

  try {
    const respuesta = await axios.get('/api/mascotas', {
      params: {
        rut
      }
    });

    mensaje.textContent = 'Mascotas encontradas:';
    resultados.innerHTML = '';

    respuesta.data.forEach(mascota => {
      resultados.innerHTML += `
        <p>
          <strong>Nombre:</strong> ${mascota.nombre}<br>
          <strong>RUT del dueño:</strong> ${mascota.rut}
        </p>
      `;
    });
  } catch (error) {
    if (error.response) {
      mensaje.textContent = error.response.data.mensaje;
    } else {
      mensaje.textContent = 'Ocurrió un error al buscar las mascotas';
    }

    resultados.innerHTML = '';
  }
});

const botonEliminarNombre = document.getElementById('botonEliminarNombre');

botonEliminarNombre.addEventListener('click', async () => {
  const nombre = document.getElementById('eliminarNombre').value;

  if (!nombre) {
    mensaje.textContent = 'Debes ingresar el nombre de una mascota';
    resultados.innerHTML = '';
    return;
  }

  try {
    const respuesta = await axios.delete('/api/mascotas', {
      params: {
        nombre
      }
    });

    mensaje.textContent = respuesta.data.mensaje;
    resultados.innerHTML = '';

    document.getElementById('eliminarNombre').value = '';
  } catch (error) {
    if (error.response) {
      mensaje.textContent = error.response.data.mensaje;
    } else {
      mensaje.textContent = 'Ocurrió un error al eliminar la mascota';
    }

    resultados.innerHTML = '';
  }
});

const botonEliminarRut = document.getElementById('botonEliminarRut');

botonEliminarRut.addEventListener('click', async () => {
  const rut = document.getElementById('eliminarRut').value;

  if (!rut) {
    mensaje.textContent = 'Debes ingresar el RUT del dueño';
    resultados.innerHTML = '';
    return;
  }

  try {
    const respuesta = await axios.delete('/api/mascotas', {
      params: {
        rut
      }
    });

    mensaje.textContent = respuesta.data.mensaje;
    resultados.innerHTML = '';

    document.getElementById('eliminarRut').value = '';
  } catch (error) {
    if (error.response) {
      mensaje.textContent = error.response.data.mensaje;
    } else {
      mensaje.textContent = 'Ocurrió un error al eliminar las mascotas';
    }

    resultados.innerHTML = '';
  }
});