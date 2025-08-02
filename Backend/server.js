const express = require('express');
const mongoose = require('mongoose');   
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());

const genreRoutes = require('./routes/genre');
const authorRoutes = require('./routes/author');
const publisherRoutes = require('./routes/publisher');
const bookRoutes = require('./routes/book');

const PORT = process.env.PORT;
const API_KEY = process.env.AUTH_TOKEN;
const MONGOURL = process.env.MONGO_URL;

mongoose
    .connect(MONGOURL)
    .then(()=>{
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
}).catch(err => console.log(err));




app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/publisher',publisherRoutes);
app.use('/genre',genreRoutes);
app.use('/author',authorRoutes);
app.use('/book', bookRoutes);



