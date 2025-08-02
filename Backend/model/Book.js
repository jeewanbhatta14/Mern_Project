
const mongoose = require('mongoose');
require("./Genre");
require("./Author");
require("./Publisher");
const { title } = require('process');

const BookSchema = new mongoose.Schema({
    "title": String,
    "author": {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author'
    },
    "genre": {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Genre'
    },
    "publisher": {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Publisher'
    },
    "status":String,
    "price": Number,
    "pages": Number,
    "publishedYear": Number,
    "language":{
        type: String,
        default: 'English'
    }
});

const BookModel = mongoose.model('Book', BookSchema);

module.exports = BookModel; 