const mongoose=require("mongoose");
const BookSchema=new mongoose.Schema({
    name:{type:String,required:true},
    author:{type:String,required:true},
    isavailable:{type:String,required:true}
    })
const bookModel=mongoose.model("book",BookSchema);
module.exports=bookModel;