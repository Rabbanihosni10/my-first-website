// const express=require('express');
// const app=express();

// app.get("/",(req,res)=>{
//     res.send("Hello World!");
// })

// app.get("/about",(req,res)=>{
//     res.send("Hello This is about page!");
// })

// app.listen(3000,()=>{
//     console.log("Server is running on port 3000");
// }) 
// const express=require('express');
// const app=express();
// const PORT=3001;

// app.get('/',(req,res)=>{
//     res.send("Hello World");
// });

// app.listen(PORT,()=>{
//     console.log(`Server is running on PORT: ${PORT}`);
// })



// REST API Principles:
// GET=> To fetch data from the server 
// POST=> To send data to the server
// PUT/PATCH=> To update data on the server
// DELETE=> To delete data from the server



/*

individual note object
note={
    title:"My first note",
    description:"This is my first note"
}

to store multiple notes we can use an array of objects
notes=[
    {
        title:"My first note",
        description:"This is my first note"
    },
    {
        title:"My second note",
        description:"This is my second note"
    }
]

*/



// its main task is toi start the server 


// const app=require('./src/app');


// // app.get()


// const PORT=3001;
// app.listen(PORT,()=>{
//     console.log(`Server is running on port ${PORT}`)
// });````````````````````````````



// its main task is to start an server 

const app=require('./src/app');
const connectDB=require('./src/db/db');


const PORT=3001;
connectDB(); /** connect to the database */




app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})