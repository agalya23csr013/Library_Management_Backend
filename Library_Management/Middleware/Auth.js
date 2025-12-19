const jwt=require('jsonwebtoken');
const mongoose=require('mongoose');
const userModel=require('../Models/UserModel');
const bookModel=require('../Models/BookModel');
const auth=async (req,res,next)=>{
    try {
        const {token}=req.cookies;
        console.log(token);
        if(!token){
            return res.json({message:"No token found"});
        }
        const decoded=await jwt.verify(token,"Library123");
        console.log(decoded);
        if(!decoded){
            return res.json({message:"invalid token"});
        }
        const userId=decoded.userId;
        const userdata=await userModel.findById(userId);
        console.log(userdata);
        if(!userdata){
            return res.json({message:"user not found"});
        }
        req.user=userId;
        req.role=userdata.role;
        next();
    } catch (error) {
        res.json({message:error.message});
    }
}
module.exports=auth;