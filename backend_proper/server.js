// const express=require('express');
// const app=express();

// app.get("/",(req,res)=>{
//     res.send("Hello World!");
// })

// app.get("/about",(req,res)=>{
//     res.send("Hello This is about page!");
// })

// app.listen(3000,()=>{
//     console.log("Server is running on port 3000");
// }) 


// its main task is toi start the server 


const app=require('./src/app');


// app.get()


const PORT=3001;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
});````````````````````````````