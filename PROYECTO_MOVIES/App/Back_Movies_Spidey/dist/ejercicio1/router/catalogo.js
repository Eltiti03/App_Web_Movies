import { Router } from "express";
import { randomUUID } from 'crypto';
import { validateMovie, patchMovie } from "../Schemas_valid/schemas.js";
export const router = Router();
const listMovies = [];
router.get('/', async (req, res) => {
    try {
        const movie = await fetch(`https://imdb.iamidiotareyoutoo.com/search?q=Spiderman`);
        const data = await movie.json();
        if (!movie) {
            return res.status(500).json({ error: 'Error at server...' });
        }
        res.json({ estado: data.ok, peliculas: data.description });
    }
    catch (err) {
        res.status(500).json({ error: "Error al obtener los datos de las peliculas" });
    }
});
router.post('/', async (req, res) => {
    try {
        const result = validateMovie(req.body);
        if (!result.success) {
            return res.status(422).json(JSON.parse(result.error.message));
        }
        //esto es para pedircelo al cliente
        /*if (!req.body["#IMDB_ID"]) {
          return res.status(400).json({ error: "Debe enviar una pelicula de spiderman" });
        }*/
        const newMovie = {
            "#IMDB_ID": randomUUID(),
            ...result.data
        };
        listMovies.push(newMovie);
        return res.status(201).json(newMovie);
    }
    catch (error) {
        return res.status(500).json({ error: "Error de servidor!! Responda a la peticion con los datos..." });
    }
});
router.get('/cargados', (req, res) => {
    try {
        res.status(200).json(listMovies);
    }
    catch (err) {
        return res.status(500).json({ err: 'Error en la optencion de las peliculas...' });
    }
});
router.patch('/cargados/:id', (req, res) => {
    try {
        const result = patchMovie(req.body);
        if (!result.success) {
            return res.status(422).json(JSON.parse(result.error.message));
        }
        const { id } = req.params;
        const getMovie = listMovies.findIndex(m => m["#IMDB_ID"] === id);
        if (getMovie === -1) {
            return res.status(404).json({ message: "Movie not found" });
        }
        const upMovie = { ...listMovies[getMovie], ...result.data };
        listMovies[getMovie] = upMovie;
        return res.json(upMovie);
    }
    catch (err) {
        return res.status(500).json({ err: 'Error en la optencion de las peliculas...' });
    }
});
router.delete('/cargados/:id', (req, res) => {
    try {
        const { id } = req.params;
        const indexMovie = listMovies.findIndex(m => m["#IMDB_ID"] === id);
        if (indexMovie === -1) {
            return res.status(404).json({ message: "Movie not found" });
        }
        listMovies.splice(indexMovie, 1);
        return res.status(200).json({ message: 'Pelicula eliminada...' });
    }
    catch (err) {
        return res.status(500).json({ err: 'Error en la optencion de las peliculas...' });
    }
});
