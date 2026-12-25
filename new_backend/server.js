const app=require("./src/app")
const connectDB=require('./src/db/db');


connectDB();

const PORT=3000;


app.listen(PORT,async ()=>{
    console.log(`Server is running at PORT: ${PORT}`);
})

