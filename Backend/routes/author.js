
const express = require('express');
const router = express.Router();
const path = require('path');
const auth = require('../middleware/auth');
const Author = require('../model/Author');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../public/uploads/'));
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

router.get('/', auth, async (req, res) => {
    try {
        const authors = await Author.find();
        res.status(200).send(authors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', auth, async (req, res) => {
    try {
        const author = await Author.findById(req.params.id);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        res.status(200).send(author);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.post('/', auth, upload.single('image'), async (req, res) => {
    const name = req.body.name;
    console.log(name);
    // const image = req.file ? "/uploads/" + req.file.path : null;
    console.log(req.body);
    const author = {
        "name": name,
        "image": req.file ?  req.file.filename : null
    }
    try {
        const newAuthor = await Author(author);
        const savedAuthor = await newAuthor.save();
        res.status(200).json({"Success":"Author Added Successfully"});
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// router.patch('/:id', auth, async(req,res)=>{
//     Object.assign(res.author,req.body);
//     try{
//         const updatedAuthor = await res.author.save();
//         res.json(updatedAuthor);
//     }catch(err){
//         res.status(400).json({Error:err.message});
//     }
// })

router.put('/:id', auth,upload.single('image'), async (req, res) => {
    const name = req.body.name;
    console.log(name);
    // const image = req.file ? "/uploads/" + req.file.path : null;
    console.log(req.body);
    const author = {
        "name": name,
        "image": req.file ?  req.file.filename : null
    }
    try {
        const author = await Author.findById(req.params.id);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        if(req.body.name) author.name = req.body.name;
        if(req.file){
            author.image = "/uploads/" + req.body.filename;
        }
        await author.save();
        res.status(200).json({ message: 'Author updated successfully', "Author": author });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/:id', auth, async (req, res) => {
    try {
        const author = await Author.findById(req.params.id);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        await Author.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Author deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;


