const express = require('express');
const router = express.Router();

const {createTestimony} = require("../validators/testimony_input");
const Testimony = require('../models/testimony');


router.get("/",async(req,res)=>{
    try{
        const testimonies = await Testimony.aggregate([
            {$match: { rating: { $gte: 4 } } }, //choose all the rating which are 5 and above stars
            {$sample: { size: 5 }} // randomly selects any 5
        ]);
        res.json(testimonies);
    }
    catch(err){
        console.log("facing problem to fetch data from DataBase");
        res.status(500).json({msg:"internal server error"});
    }

});

router.post('/',async(req,res)=>{
    const testimony=req.body;

    try { createTestimony.parse(testimony); }
    catch(err){
        res.status(400).json({
            msg:"invalid input"
        });
        console.log(err.errors);
        return;
    }

    await Testimony.create({
        name : testimony.name,
        location : testimony.location,
        rating : testimony.rating,
        text : testimony.text,
        image : testimony.image
    })

    res.json({
        msg:"new testimony has been added"
    })
})

module.exports = router