// const app=require('./src/app');

// const PORT=3002;


// app.listen(PORT,()=>{
//     console.log(`Server is running on PORT: ${PORT}`);
// })


const app=require('./src/app');
const connectDB=require('./src/db/db');
const noteModel=require('./src/models/note.model');
const PORT=3000;



connectDB();
app.listen(PORT,()=>{
    console.log(`Server is running on port: ${PORT}`);
});