// npm init -y => nodejs application initiate
// npm i express => install express framework


const express=require('express');
const app=express();

const PORT=4000;

app.get('/',(req,res)=>{
    res.send("Hello World!");
})
app.get('/about',(req,res)=>{
    res.send("Hello this is the about page!");
})
app.get('/Home',(req,res)=>{
    res.send("Hello this is the home page!");
})
app.listen(PORT,()=>{
    console.log(`The server is running on port ${PORT}`);
})

