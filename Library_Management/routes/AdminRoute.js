const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const userModel=require('../Models/UserModel');
const jwt=require('jsonwebtoken');
router.post('/adminlogin', async (req, res) => {
    try {
        const {email,password}=req.body;
        const user =await userModel.findOne({email:email});
        if(user.role!='admin'){
            return res.json({message:"not authorized"});
        };
        const verifypassword=await bcrypt.compare(password,user.password);
        console.log(verifypassword);
        const ispasswordcorrect=user.password===password;
        console.log(ispasswordcorrect);
        if(verifypassword===false){
            return res.json({message:"incorrect password"});
        }
        const token=await jwt.sign({userId:user._id},"Library123")
        res.cookie("token",token)
        res.json({message:"admin logged in successfully", data:user});
    }catch (error) {
        res.send({message:error.message});
    }
});
router.patch('/assignbook/:userId', async (req, res) => {
    try {
        const {userId}=req.params;
        const {bookId}=req.body;
        const user=await userModel.findById(userId);
        if(!user){
            return res.json({message:"user not found"});
        }
        const assign=await userModel.findByIdAndUpdate(userId,{AssignedBooks:bookId});
        res.json({message:"book assigned successfully", data:assign});
    }catch (error) {
        res.send({message:error.message});
    }
});
module.exports=router;