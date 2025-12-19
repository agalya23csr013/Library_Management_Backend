const mongoose=require("mongoose");
const UserSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    role:{type:String,enum:['user','admin'],default:'user'},
    AssignedBooks:[{type:mongoose.Schema.Types.ObjectId,ref:'book'}]
},{timestamps:true});
const userModel=mongoose.model("user",UserSchema);
module.exports=userModel;