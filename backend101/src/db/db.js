// const mongoose=require('mongoose');


// async function connectDB(){
//     await mongoose.connect("mongodb+srv://<db_username>:<db_password>@yt-complete-backend.uj7tcni.mongodb.net/tobarok");
//     console.log("Connected to the db");
// }

const mongoose=require('mongoose');

async function connectDB(){
    await mongoose.connect('mongodb+srv://yt-complete-backend:Reb9lUk34yBty4jq@yt-complete-backend.uj7tcni.mongodb.net/tobarok');
    console.log("Connected to DB!");
}
// connectDB();
module.exports=connectDB;





// const mongoose=require('mongoose');

// async function connectDB(){
//     await mongoose.connect('');
//     console.log("Connected to DB");
    
// }

// module.exports=mongoose.connectDB;