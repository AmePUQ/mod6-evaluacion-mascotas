const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

const rutaMascotas = path.join(__dirname, 'data', 'mascotas.json');

app.use(express.json());
app.use(express.static('public'));

function leerMascotas() {
  const datos = fs.readFileSync(rutaMascotas, 'utf-8');
  return JSON.parse(datos);
}

function guardarMascotas(mascotas) {
  fs.writeFileSync(rutaMascotas, JSON.stringify(mascotas, null, 2));
}

app.get('/api/mascotas', (req, res) => {
  const mascotas = leerMascotas();
  const { nombre, rut } = req.query;

  if (nombre) {
    const mascotaEncontrada = mascotas.find(
      mascota => mascota.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (!mascotaEncontrada) {
      return res.status(404).json({
        mensaje: 'No se encontró una mascota con ese nombre'
      });
    }

    return res.json(mascotaEncontrada);
  }

  if (rut) {
    const mascotasEncontradas = mascotas.filter(
      mascota => mascota.rut === rut
    );

    if (mascotasEncontradas.length === 0) {
      return res.status(404).json({
        mensaje: 'No se encontraron mascotas asociadas a ese rut'
      });
    }

    return res.json(mascotasEncontradas);
  }

  res.json(mascotas);
});

app.post('/api/mascotas', (req, res) => {
  const { nombre, rut } = req.body;

  if (!nombre || !rut) {
    return res.status(400).json({
      mensaje: 'El nombre y el rut son obligatorios'
    });
  }

  const mascotas = leerMascotas();

  const nuevaMascota = {
    nombre,
    rut
  };

  mascotas.push(nuevaMascota);
  guardarMascotas(mascotas);

  res.status(201).json({
    mensaje: 'Mascota registrada correctamente',
    mascota: nuevaMascota
  });
});

app.delete('/api/mascotas', (req, res) => {
  const { nombre, rut } = req.query;
  const mascotas = leerMascotas();

  if (nombre) {
    const mascotaExiste = mascotas.some(
      mascota => mascota.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (!mascotaExiste) {
      return res.status(404).json({
        mensaje: 'No se encontró una mascota con ese nombre'
      });
    }

    const mascotasActualizadas = mascotas.filter(
      mascota => mascota.nombre.toLowerCase() !== nombre.toLowerCase()
    );

    guardarMascotas(mascotasActualizadas);

    return res.json({
      mensaje: 'Mascota eliminada correctamente'
    });
  }

  if (rut) {
    const mascotasDelRut = mascotas.filter(
      mascota => mascota.rut === rut
    );

    if (mascotasDelRut.length === 0) {
      return res.status(404).json({
        mensaje: 'No se encontraron mascotas asociadas a ese rut'
      });
    }

    const mascotasActualizadas = mascotas.filter(
      mascota => mascota.rut !== rut
    );

    guardarMascotas(mascotasActualizadas);

    return res.json({
      mensaje: 'Mascotas asociadas al rut eliminadas correctamente'
    });
  }

  return res.status(400).json({
    mensaje: 'Debes enviar el nombre o el rut'
  });
});

app.use((req, res) => {
  res.status(404).json({
    mensaje: 'Ruta no encontrada'
  });
});

app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).json({
    mensaje: 'Ocurrió un error interno en el servidor'
  });
});


app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});