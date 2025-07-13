const mongoose=require('mongoose');

const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.DB_STRING);
        console.log("Successfully connected to the DataBase");
    }
    catch(err){
        console.log("Connection to the DataBase failed");
        process.exit(1);
    }
};

module.exports = connectDB;