const express = require('express');
const app = express();
const PORT = 3000;

app.get('/mensaje', (req, res) => {
    res.json({
        mensaje: 'Hola desde el servidor'
    });
});

app.get('/nombre', (req, res) => {
    res.json({
        Nombre: 'Juljhancer Javier Cañarte Lozano',
        Asignatura: 'Desarrollo basado en plataforma'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en http://localhost:${PORT}`);
});