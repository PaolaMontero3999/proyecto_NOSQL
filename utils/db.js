const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conectado correctamente a MongoDB');
};

module.exports = connectDB;