
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Publisher = require('../model/Publisher');


router.get('/', auth, async (req, res) => {
    try {
        const publishers = await Publisher.find();
        res.status(200).send(publishers);
    }catch (error) {
        res.status(500).json({ "Error": error.message });
    }
});

router.get('/:id', auth, async (req, res) => {
    try {
        const publisherData = await Publisher.findById(req.params.id);
        if (!publisherData) return res.status(404).json({ "Error": "Publisher not found" });
        res.status(200).send(publisherData);
    } catch (error) {
        res.status(500).json({ "Error": error.message });
    }
});
router.get("/",auth,async (req,res) =>{
    const {name} =req.query;
    try{
        const query =name ? {name :{$regex : name, $options :"i"}} :{};
        const publishers = await Publisher.find(query);
        res.json(publishers);
    }catch(error){
        console.error(error);
        res.status(500).json({error:"Failed to fetch publishers"});
    }
})

router.post('/', auth, async (req, res) => {
    const name = req.body.name;

    const newPublisher = {
        "name": name
    }
    try {
        const publisherData = await Publisher(newPublisher);
        const savedPublisher = await publisherData.save();
        res.status(201).json({"Success":"Publisher Added Successfully"});
    } catch (error) {
        res.status(500).json({ "Error": error.message });
    }
});

router.put('/:id', auth, async (req, res) => {
    const name = req.body.name;
    try {
        const publisherData = await Publisher.findById(req.params.id);
        if (!publisherData) return res.status(404).json({ "Error": 'Publisher not found' });
        publisherData.name = name;
        await publisherData.save();
        res.status(200).json({ message: 'Publisher updated successfully', "Publisher": publisherData });
    } catch (error) {
        res.status(500).json({ "Error": error.message });
    }
});

router.delete('/:id', auth, async (req, res) => {
    try {
        const publisherData = await Publisher.findById(req.params.id);
        if (!publisherData) return res.status(404).json({ "Error": 'Publisher not found' });
        await Publisher.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Publisher deleted successfully' });
    } catch (error) {
        res.status(500).json({ "Error": error.message });
    }
});

module.exports = router;