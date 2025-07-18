require('dotenv').config();
const express=require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const testimonyRoute=require('./routes/testimony')




const app=express();
app.use(express.json());
app.use(cors({
   origin: 'https://singular-chaja-647fc7.netlify.app/',
    //origin:'http://localhost:5173/',
    credentials: true
}));

app.use('/testimony',testimonyRoute);

connectDB().then(()=>{
    app.listen(process.env.PORT,async()=>{
        console.log("the server is running");
    });
})
