const express =require('express');
const multer=require('multer');
const uploadFile=require("./services/storage.service");


const app=express();
app.use(express.json());   // this middleware only used for text or raw format
const upload=multer({
    storage: multer.memoryStorage()
})

app.post("/create-post",upload.single("image"), async (req,res)=>{

    console.log(req.body);
    console.log(req.file);
    console.log("Post Uploaded!");
    const result=await uploadFile(req.file.buffer);
    console.log(result);
    res.status(201).json({

      })
});


module.exports=app;