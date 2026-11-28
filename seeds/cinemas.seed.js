require('dotenv').config();
const mongoose = require('mongoose');
const Cinema = require('../models/cinemas');
const Movie = require('../models/movie');

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    const movies = await Movie.find();

    const cinemas = [
      {
        name: 'Cinesur',
        location: 'Cádiz',
        movies: movies.slice(0, 3).map(movie => movie._id),
      },
      {
        name: 'Yelmo Cines',
        location: 'Madrid',
        movies: movies.slice(3, 6).map(movie => movie._id),
      },
    ];

    await Cinema.deleteMany({});
    await Cinema.insertMany(cinemas);

    console.log('Cines insertados correctamente');
  })
  .catch((error) => {
    console.error('Error:', error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());