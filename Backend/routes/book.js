
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Book = require('../model/Book');
const { model } = require('mongoose');
const { error } = require('console');

router.get('/', auth, async (req, res) => {
    try {
        const books = await Book.find()
        .populate('author')
        .populate('genre')
        .populate('publisher');
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', auth, async (req, res) => {  
    try {
        const book = await Book.findById(req.params.id)
        .populate('author')
        .populate('genre')
        .populate('publisher');
        if (!book) return res.status(404).json({ message: 'Book not found' });
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post("/",auth,async (req,res) =>{
    try{
        const books = new Book(req.body);
        const savedBooks = await books.save();
        res.status(201).json(savedBooks);
    }catch(error){
        console.error(error);
        res.status(500).json({error:"Failed to fetch books"});
    }
})



router.put('/:id', auth, async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        if(!updatedBook) return res.status(404).json({message:"Book not found"});
        res.json(updatedBook);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:id', auth, async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ message: 'Book not found' });
        await Book.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;