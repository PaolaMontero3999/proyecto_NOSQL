require('dotenv').config();

const express = require('express');
const connectDB = require('./utils/db');
const movieRoutes = require('./routes/movie.routes');

const server = express();
const PORT = process.env.PORT || 3000;

server.use(express.json());
server.use(express.urlencoded({ extended: false }));

// Rutas de películas
server.use('/movies', movieRoutes);

// Control de rutas no encontradas
server.use((req, res, next) => {
    const error = new Error('Route not found');
    error.status = 404;
    next(error);
});

// Control de errores
server.use((error, req, res, next) => {
    return res.status(error.status || 500)
        .json(error.message || 'Unexpected error');
});

// Conexión y arranque del servidor
connectDB()
    .then(() => {
        server.listen(PORT, () => {
            console.log(`Server running in http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });