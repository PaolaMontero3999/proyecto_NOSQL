const express = require('express');
const mongoose = require('mongoose');
const Movie = require('../models/movie');
const router = express.Router();

// Obtener todas las películas
router.get('/list', async (req, res, next) => {
    try {
        const movies = await Movie.find();
        return res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
});

// Obtener una película por su ID
router.get('/id/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json('ID no válido');
        }

        const movie = await Movie.findById(id);

        if (!movie) {
            return res.status(404).json('Película no encontrada');
        }

        return res.status(200).json(movie);
    } catch (error) {
        next(error);
    }
});

// Buscar películas por título
router.get('/title/:title', async (req, res, next) => {
    try {
        const { title } = req.params;
        const movies = await Movie.find({ title: title });
        return res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
});

// Buscar películas por género
router.get('/genre/:genre', async (req, res, next) => {
    try {
        const { genre } = req.params;
        const movies = await Movie.find({ genre: genre });
        return res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
});

// Buscar películas estrenadas a partir de un año
router.get('/date/:year', async (req, res, next) => {
    try {
        const year = Number(req.params.year);

        if (!Number.isInteger(year)) {
            return res.status(400).json('Año no válido');
        }

        const movies = await Movie.find({
            year: { $gte: year }
        });

        return res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
});

// Buscar películas estrenadas desde 2010
router.get('/date', async (req, res, next) => {
    try {
        const movies = await Movie.find({
            year: { $gte: 2010 }
        });

        return res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
});

// Crear una nueva película
router.post('/create', async (req, res, next) => {
    try {
        const newMovie = new Movie({
            title: req.body.title,
            director: req.body.director,
            year: req.body.year,
            genre: req.body.genre
        });

        const createdMovie = await newMovie.save();
        return res.status(201).json(createdMovie);
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json(error.message);
        }
        next(error);
    }
});

// Modificar una película
router.put('/edit/id/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json('ID no válido');
        }

        const movieUpdated = await Movie.findByIdAndUpdate(
            id,
            {
                title: req.body.title,
                director: req.body.director,
                year: req.body.year,
                genre: req.body.genre
            },
            { new: true, runValidators: true }
        );

        if (!movieUpdated) {
            return res.status(404).json('Película no encontrada');
        }

        return res.status(200).json(movieUpdated);
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json(error.message);
        }
        next(error);
    }
});

// Eliminar una película
router.delete('/id/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json('ID no válido');
        }

        const movieDeleted = await Movie.findByIdAndDelete(id);

        if (!movieDeleted) {
            return res.status(404).json('Película no encontrada');
        }

        return res.status(200).json('Película eliminada correctamente');
    } catch (error) {
        next(error);
    }
});

module.exports = router;
