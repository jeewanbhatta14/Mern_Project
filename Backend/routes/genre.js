
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Genre = require('../model/Genre');


router.get('/',auth, async (req, res) => {
    try {
        const genres = await Genre.find();
        res.status(200).send(genres);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', auth, async (req, res) => {
    try {
        const genre = await Genre.findById(req.params.id);
        if (!genre) return res.status(404).json({ message: 'Genre not found' });
        res.status(200).send(genre);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/",auth,async (req,res) =>{
    const {name} =req.query;
    try{
        const query =name ? {name :{$regex : name, $options :"i"}} :{};
        const genres = await Genre.find(query);
        res.json(genres);
    }catch(error){
        console.error(error);
        res.status(500).json({error:"Failed to fetch genres"});
    }
})

router.post('/', auth, async (req, res) => {
    const name = req.body.name;

    const genre = {
        "name": name
    }
    try {
        const newGenre = await Genre(genre);
        const savedGenre = await newGenre.save();
        res.status(201).json({"Success":"Genre Added Successfully"});
    } catch (error) {
        res.status(500).json({ "Error": error.message });
    }
});

router.put('/:id', auth, async (req, res) => {
    const name = req.body.name;
    try{
        const genre= await Genre.findById(req.params.id);
        if (!genre) return res.status(404).json({ "Error": 'Genre not found' });
        genre.name = name;
        await genre.save();
        res.status(200).json({ message: 'Genre updated successfully', "Genre": genre });
    } catch (error) {
        res.status(500).json({ "Error": error.message });
    }
});

router.delete('/:id', auth, async (req, res) => {
    try{
        const genre = await Genre.findById(req.params.id);
        if (!genre) return res.status(404).json({ "Error": 'Genre not found' });
        await Genre.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Genre deleted successfully' });

    } catch (error) {
        res.status(500).json({ "Error": error.message });
    }
});


module.exports = router;
