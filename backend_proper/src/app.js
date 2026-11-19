//Its main  duty is to create server 

const express=require('express');
const app=express();



/**
 * 
 * note={
 *      title: "my first note",
 *      description: "this is my first note" 
 * }
 * 
 * array of objects
 * const notes= [
 *      {
 *      title: "my first note",
 *      description: "this is my first note" 
 *      },
 * {
 *      title: "my first note",
 *      description: "this is my first note" 
 * },{
 *      title: "my first note",
 *      description: "this is my first note" 
 * }
 * ]
 */



// title, description

// POST ,/notes
const notes=[];
app.post('/notes', (req,res)=>{ 
    console.log(req.body);
})

// app.get()
// app.patch()

module.exports=app;