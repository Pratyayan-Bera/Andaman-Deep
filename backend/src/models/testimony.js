const mongoose = require('mongoose');

const testimonySchema = new mongoose.Schema({
    name : String,
    location : String,

    rating : {
        type:Number,
        min:1,
        max:5
    },

    text : String,
    image : String,

    date : {
        type : String,
        default : ()=>{
            const now=new Date();
            return `${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()}`
        }
    }

});

const Testimony=mongoose.model('Testimony',testimonySchema);

module.exports = Testimony;