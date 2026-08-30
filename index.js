const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

// Middleware para procesar datos en formato JSON
app.use(express.json());

// Ruta principal para servir el HTML
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// GET /canciones - Obtener la lista de canciones
app.get('/canciones', (req, res) => {
    const canciones = JSON.parse(fs.readFileSync('repertorio.json', 'utf8'));
    res.json(canciones);
});

// POST /canciones - Agregar una nueva canción
app.post('/canciones', (req, res) => {
    const nuevaCancion = req.body;
    const canciones = JSON.parse(fs.readFileSync('repertorio.json', 'utf8'));
    canciones.push(nuevaCancion);
    fs.writeFileSync('repertorio.json', JSON.stringify(canciones, null, 2));
    res.send('Canción agregada con éxito');
});

// PUT /canciones/ Editar una canción existente
app.put('/canciones/:id', (req, res) => {
    const { id } = req.params;
    const cancionEditada = req.body;
    const canciones = JSON.parse(fs.readFileSync('repertorio.json', 'utf8'));
    const index = canciones.findIndex(c => c.id == id);
    
    if (index !== -1) {
        canciones[index] = cancionEditada;
        fs.writeFileSync('repertorio.json', JSON.stringify(canciones, null, 2));
        res.send('Canción actualizada con éxito');
    } else {
        res.status(404).send('Canción no encontrada');
    }
});

// DELETE /canciones/ Eliminar una canción
app.delete('/canciones/:id', (req, res) => {
    const id = req.params.id || req.query.id;
    const canciones = JSON.parse(fs.readFileSync('repertorio.json', 'utf8'));
    const cancionesFiltradas = canciones.filter(c => c.id != id);
    
    fs.writeFileSync('repertorio.json', JSON.stringify(cancionesFiltradas, null, 2));
    res.send('Canción eliminada con éxito');
});

// Levantar el servidor
app.listen(PORT, () => {
    console.log(`Servidor levantado en http://localhost:${PORT}`);
});
