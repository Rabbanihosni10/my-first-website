const mongoose=require('mongoose');



const noteSchema=new mongoose.Schema({
    title:{
        type:String,
        description:String,
    }
})




const noteModel=mongoose.model('note',noteSchema);


module.exports=noteModel;


/**
 * 
 * CRUD Opertations
 * 
 * Create => POST
 * Read => PUT
 * Update => PATCH
 * Delete => DELETE
 */

// const mongoose=require('mongoose');
// const noteSchema=new mongoose.Schema({

// })