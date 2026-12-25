const mongoose=require('mongoose');


async function connectDB(){
    await mongoose.connect("mongodb+srv://yt-complete-backend:Reb9lUk34yBty4jq@yt-complete-backend.uj7tcni.mongodb.net/project-1");
    console.log("Connected to DB");   
}


module.exports=connectDB;