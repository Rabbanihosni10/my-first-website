// 

// const express=require()

// to create an express server 




const express=require('express');
const noteModel=require('./models/note.model');
app.use(express.json());

/**
 * POST /notes => create a new note
 * GET /notes => get all notes
 * DELETE /notes/:id => delete a note by id
 * PATCH /notes/:id => update a note by id
 */


app.post('/notes',(req,res)=>{
    const data=req.body;
    noteModel.create({
        title:data.title,
        description:data.description
    }).then((note)=>{
    }) /* data = {title, description} */
})





const app=express();

// middleware
app.use(express.json()); // to parse the incoming request body in JSON format

const notes=[]

/** In every notes frontend or user gave ->  title, description */
/** POST method /notes->api */

// note = {title, description}


// app.post('/notes',(req,res)=>{
//     console.log(req.body);
//     notes.push(req.body);
//     res.status(201).json({
//         message:"Note Created Successfully",
//     });
// })


// /** Get method /notes-> api */
// app.get('/notes',(req,res)=>{
//     res.status(200).json({
//         message:"Notes fetched successfully",
//         notes:notes
//     })
//     console.log(notes);
// })

// // delete method /notes/:index-> api

// app.delete('/notes/:index',(req,res)=>{
//     const id=req.params.index; /** index value here is (0-infinity) , that means integer */
//     console.log(id);  
//     delete notes[id];
//     res.status(200).json({
//         message:'Note Deleted Successfully',
//         notes:notes
//     })
//     console.log(notes);
// })

// app.patch('/notes/:index',(req,res)=>{
//     const id=req.params.index;
//     console.log(id);
//     const description=req.body.description;
//     notes[id].description=description;
//     res.status(200).json({
//         message:'Note Updated Successfully',
//         notes:notes
//     })
//     console.log(notes);
// })


module.exports=app;

// app.delete('/notes/:index',(req,res)=>{
//     const id=req.params.inbdex;
//     console.log(id);
//     delete notes[id];
//     res.status(200).json({
//         message:'Note Deleted Successfully',
//         notes:notes
//     })
//     console.log(notes);
// })


// app.get('/notes',(req,res)=>{
//     res.status(200).json({
//         message:"Notes fetched successfully",
//         notes:notes
//     })
// })
// app.post('/notes',(req,res)=>{
//     console.log(req.body);
//     notes.push(req.body);
//     res.status(201).json({
//         message:'Note Created Successful',
        
//     })  
// })
// app.delete('/notes/:index',(req,res)=>{
//     const id=req.params.index;
//     console.log(id);
//     delete notes[id];
//     res.status(200).json({
//         message:'Note Deleted Successfully',
//         notes:notes
//     })
// })


// const express=require('express');
// const app=express();

// app.use(express.json());
// const notes=[];

// app.get('/notes',(req,res)=>{
//     res.status(200).json({
//         message:'Notes fetched successfully',
//         notes:notes
//     })
//     console.log(notes);
// })

// app.post('/notes',(req,res)=>{
//     console.log(req.body);
//     notes.push(req.body);
//     res.status(201).json({
//         message:'Note pushed successfully',
//         notes:notes
//     })
//     console.log(notes);
// })

// app.patch('/notes/:index',(req,res)=>{
//     const id=req.params.index;
//     console.log(id);
//     const description=req.body.description;
//     notes[id].description=description;
//     res.status(200).json({
//         message: 'Note Updated Successfully',
//         notes:notes
//     })
//     console.log(notes);
// })

// app.delete('/notes/:index',(req,res)=>{
//     const id=req.params.index;
//     console.log(id);
//     delete notes[id];
//     res.status(200).json({
//         message:'Note Deleted Successfully',
//         notes:notes
//     })
//     console.log(notes);
// })

// module.exports=app;