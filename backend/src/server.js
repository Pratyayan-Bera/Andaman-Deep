require('dotenv').config();
const express=require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const testimonyRoute=require('./routes/testimony')




const app=express();
app.use(express.json());
app.use(cors({
    origin: 'https://andamandeeptourandtravels.netlify.app',
    credentials: true
}));

app.use('/testimony',testimonyRoute);

connectDB().then(()=>{
    app.listen(process.env.PORT,async()=>{
        console.log("the server is running");
    });
})
