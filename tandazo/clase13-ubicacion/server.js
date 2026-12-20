const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());

const lugares = [];
// Obtener todos los lugares registrados
app.get('/lugares', (req, res) => {
  res.json(lugares);
});
// Registrar una nueva ubicación
app.post('/lugares', (req, res) => {
  const { lat, lng } = req.body;

  if (
    typeof lat !== 'number' ||
    typeof lng !== 'number' ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lng) ||
    lat < -90 || lat > 90 ||
    lng < -180 || lng > 180
  ) {
    return res.status(400).json({
      error: 'Coordenadas inválidas o fuera de rango.'
    });
  }
  const nuevoLugar = {
    id: lugares.length + 1,
    lat,
    lng
  };
  lugares.push(nuevoLugar);
  res.status(201).json(nuevoLugar);
});
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});