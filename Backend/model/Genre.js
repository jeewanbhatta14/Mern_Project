
const mongoose = require('mongoose');

const GenreSchema = new mongoose.Schema({
    "name": String
});


const GenreModel = mongoose.model('Genre', GenreSchema);
module.exports = GenreModel;