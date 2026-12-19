const mongoose=require('mongoose');


async function connectDB(){
    await mongoose.connect("mongodb+srv://<db_username>:<db_password>@yt-complete-backend.uj7tcni.mongodb.net/tobarok");
    console.log("Connected to the db");
}