const mongoose=require('mongoose');

async function connectDB(){
    await mongoose.connect("mongodb+srv://yt-complete-backend:Reb9lUk34yBty4jq@yt-complete-backend.uj7tcni.mongodb.net/rabbani");
    console.log("Connected to MongoDB Database");
}
 
module.exports= connectDB;

// async function connectDB(){
//     await mongoose.connect("mongodb+srv://yt-complete-backend:Reb9lUk34yBty4jq@yt-complete-backend.uj7tcni.mongodb.net/rabbani");
// }



// async function connectDB(){
//     await mongoose.connect('mongoose+srv://yt-complete-backend:tables')
// }
