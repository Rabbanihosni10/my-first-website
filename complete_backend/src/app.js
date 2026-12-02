//the main task of this file is to create the server

const express=require('express');
const app=express();
app.use(express.json());

const notes=[
    // {
    //     title:
    //     description:

    // },
    // {
    //     title:
    //     description:
    // }
]

app.post('/notes',(req,res)=>{
    console.log(req.body);
    notes.push(req.body);
    // res.status(201).send("Note added successfully");
    res.status(201).json({
        message:"Note added successfully",
        notes:notes
    });
})

app.get('/notes',(req,res)=>{
    res.status(200).json({
        message:"Notes fetched successfully",
        notes:notes
    })
})


module.exports=app;
