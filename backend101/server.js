// const express= require('express');

// const app=express();

// const PORT=3002;

// app.get('/',(req,res)=>{
//     res.send('Hello World!\n This is my first server using express.js');
// })

// app.get('/about',(req,res)=>{
//     res.send("This is the about page of my first server using express");
// })
// app.listen(PORT,()=>{
//     console.log(`Server is running on PORT: ${PORT}`);
// })


const app=require('./src/app');

const PORT=3002;


app.listen(PORT,()=>{
    console.log(`Server is running on PORT: ${PORT}`);
})