// const catme=require('cat-me');
// console.log(catme());

// function sum(a,b){
//     return a+b;
// }


// const express=require("express");
// const app=express();



// app.get('/',(req,res)=>{
//     res.send("Hello World!");
// })
// app.get('/about',(req,res)=>{
//     res.send("Hello world, This is the about page!");
// })

// const PORT=3000;
// app.listen(PORT,()=>{
//     console.log(`The server is running on port ${PORT}`);
// })



// const express=require('express');
// const app=express();

// app.get('/',(req,res)=>{
//     res.send("Hello World!");
// })
// app.get('/about',(req,res)=>{
//     res.send("This is the about page!");
// })

// const PORT=3000;
// app.listen(PORT,()=>{
//     console.log(`The server is running on port ${PORT}`);
// })


// const express=require('express');
// const app=express();

// app.get('/',(req,res)=>{
//     res.send("Hello World!");
// })
// app.get('/about',(req,res)=>{
//     res.send("Hello this is the about page!");
// })

// const PORT=3000;
// app.listen(PORT,()=>{
//     console.log(`The server is running on Port ${PORT}`);
// })


// const express=require('express');
// const app=express();

// const PORT=4000;

// app.get('/',(req,res)=>{
//     console.log("Hello World!");
// })

// app.listen(PORT,()=>{
//     res.send(`The server is running on port ${PORT}`);  
// })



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
