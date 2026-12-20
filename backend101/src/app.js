// const express=require('express');
// const app=express();
// app.use(express.json());
// const notes=[];

// app.post('/notes',(req,res)=>{
//     console.log(req.body);
//     notes.push(req.body);
//     res.status(200).json({
//         message : "Notes Created Successfully"
//     })

// })

// app.get('/notes',(req,res)=>{
//     res.status(201).json({
//         message: "Notes fetched Successfully",
//         notes: notes
//     })
//     console.log(notes);
// })

// app.patch('/notes/:index',(req,res)=>{
//     const id=req.params.index;
//     console.log(id);
//     const des=req.body.description;
//     notes[id].description=des;
//     res.status(200).json({
//         message: 'Notes description is patched  successfully',
//         notes: notes
//     })
//     console.log(notes);
// })

// app.delete('/notes/:index',(req,res)=>{
//     const id=req.params.index;
//     console.log(id);
//     delete notes[id];
//     res.status(200).json({
//         message:    `ID: ${id} is deleted from notes`,
//         notes: notes
//     })
//     console.log(notes);
// })

// module.exports=app;


// const express=require('express');

/**
 * note={title,description}
 */
const express=require('express');
const app= express();
module.exports=app;