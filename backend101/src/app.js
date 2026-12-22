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
const noteModel=require('./models/note.model');
const app= express();
app.use(express.json());     // its the middle ware , without it we cant use the app



app.post('/notes',async (req,res)=>{
  const data=req.body;
  await noteModel.create({
    title: data.title,
    description: data.description
  })

  res.status(200).json({
    message: "Note Created Successfully"
  })

})

app.get('/notes',async (req,res)=>{
    const notes=await noteModel.findOne({
        title: "test_title5"
    })
    // const notes=await noteModel.find({
    //     title: "test_title5"
    // })

    /**
     * 
     * find => return [{},{}] or []
     * findOne=> return {} or null 
     * 
     */

    res.status(200).json({
        message: " Notes fetched SuccessFully",
        notes: notes
    })
})

app.patch('/notes/:id',async (req,res)=>{
    const id=req.params.id;
    console.log(id);
    const description=req.body.description;
    await noteModel.findOneAndUpdate({_id: id},{description:description})
    res.status(200).json({
        message: "Note Updated Successfully"
    })
})

app.delete('/notes/:id', async (req,res)=>{
    const id=req.params.id;
    console.log(id);
    await noteModel.findOneAndDelete({
        _id: id
    })
    res.status(200).json({
        message: "Note Delleted Successfully"
    })
})



module.exports=app;





