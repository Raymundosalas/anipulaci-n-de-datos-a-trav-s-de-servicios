const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let peliculas = require('./peliculas');


// GET - obtener todas las peliculas
app.get('/peliculas', (req, res) => {
    res.json(peliculas);
});


// GET - obtener una pelicula por ID
app.get('/peliculas/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const pelicula = peliculas.find(p => p.id === id);

    if (!pelicula) {
        return res.status(404).json({
            mensaje: "Pelicula no encontrada"
        });
    }

    res.json(pelicula);
});


// POST - crear pelicula
app.post('/peliculas', (req, res) => {

    const nuevaPelicula = {
        id: peliculas.length + 1,
        titulo: req.body.titulo,
        director: req.body.director,
        anio: req.body.anio,
        genero: req.body.genero
    };

    peliculas.push(nuevaPelicula);

    res.json({
        mensaje: "Pelicula agregada correctamente",
        pelicula: nuevaPelicula
    });

});


// PUT - actualizar pelicula
app.put('/peliculas/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const pelicula = peliculas.find(p => p.id === id);

    if (!pelicula) {
        return res.status(404).json({
            mensaje: "Pelicula no encontrada"
        });
    }

    pelicula.titulo = req.body.titulo;
    pelicula.director = req.body.director;
    pelicula.anio = req.body.anio;
    pelicula.genero = req.body.genero;

    res.json({
        mensaje: "Pelicula actualizada correctamente",
        pelicula
    });

});


// DELETE - eliminar pelicula
app.delete('/peliculas/:id', (req, res) => {

    const id = parseInt(req.params.id);

    peliculas = peliculas.filter(p => p.id !== id);

    res.json({
        mensaje: "Pelicula eliminada correctamente"
    });

});


// puerto del servidor
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en http://localhost:${PORT}`);
});
