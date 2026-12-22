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



const express=require('express');
const app=express();
const noteModel=require('./src/models/note.model');

app.use(express.json())


app.post('/notes',async (req,res)=>{
    const data=req.body;
    await noteModel.create({
        title: data.title,
        description: data.description
    });
    res.status(200).json({
        message:"Note Saved Successfully"
    })


})


// app.post("/notes",(req,res)=>{
//     const data=req.body;
//     await noteModel.create({
//         title:data.title,
//         description: data.description   
//     })
//     res.status(200).json({
//         message: "Posted successfully"
//     })
// })

app.get('/notes',async (req,res)=>{
    const notes=await noteModel.findOne({
        title: "AFDSJDFSIJNADFRS"
    })
    res.status(200).json({
        message: "Message Fetched"
    })
})    

app.get('/notes', async (req,res)=>{
    const notes= await noteModel.find({
        title: ""
    })
    res.status(200).json({
        message: " "
    })
})

app.patch('/notes/:id',async (req,res)=>{
    const id=req.params.id;
    console.log(id);
    const description=req.body.description;

    await noteModel.findOneAndUpdate({_id:id},{description:description});
    res.status(200).json({
        message: " "
    });
})

app.delete('/notes/:id',async (req,res)=>{
    const id=req.params.id;
    console.log(id);


    await noteModel.findOneAndDelete({_id:id});
    res.status(200).json({
        message: ""
    })
})


app.patch("/notes/:id", async (req,res)=>{
    const id =req.params.id;
    console.log(id);
    const description=req.body.description;
    await noteModel.findOneAndUpdate({_id:id},{description:description});
    res.status(200).json({
        message: ""
    })
})

app.delete("/notes/:id",async (req,res)=>{
    const id=req.params.id;
    console.log(id);
    
    await noteModel.findByIdAndDelete({_id:id});
    res.status(200).json({
        message:" "
    })
})

module.exports=app;
