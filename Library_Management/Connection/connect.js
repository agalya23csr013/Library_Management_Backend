const mongoose=require('mongoose');
const express=require('express');
const app=express();
async function connectDB(){
mongoose.connect('mongodb+srv://librarymanagement:librarymanagement123@librarymanagement.l7l4qwz.mongodb.net/library_management').then(()=>{
    console.log("Connected to MongoDB");
    app.listen(5000,()=>{
    console.log("Server is running on port http://localhost:5000");
})
}).catch((err)=>{
    console.log(err);
})
}
module.exports=connectDB;