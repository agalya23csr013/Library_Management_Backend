const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const mongoose=require('mongoose');
const validator=require('validator');
const userModel=require('../Models/UserModel');
const jwt=require('jsonwebtoken');
const auth=require('../Middleware/Auth');
//signup route
router.post('/signup', async (req, res) => {
    try {
        const {name,email,password,role}=req.body;
        if(!validator.isEmail(email)){
            return res.json({message:"invalid email"});
        }
        if(!validator.isStrongPassword(password)){
            return res.json({message:"password is not strong enough"});
        }
        const hashedpassword=await bcrypt.hash(password,10);
        const signupuser=new userModel({
            name:name,
            email:email,
            password:hashedpassword,
            role:role
        });
        await signupuser.save();
        res.json({message:"User signed up successfully", data:signupuser});
    } catch (error) {
        res.send({message:error.message});
    }
});
//login route
router.post('/login', async (req, res) => {
    try {
        const {email,password}=req.body;
        const user =await userModel.findOne({email:email});
        if(user.role!='user'){
            return res.json({message:"not authorized"});
        };
        const verifypassword=await bcrypt.compare(password,user.password);
        console.log(verifypassword);
        const ispasswordcorrect=user.password===password;
        console.log(ispasswordcorrect);
        if(verifypassword===false){
            return res.json({message:"incorrect password"});
        }
        const token=await jwt.sign({userId:user._id,role:user.role},"Library123")
        console.log(token);
        res.cookie("token",token)
        res.json({message:"User logged in successfully", data:user});
    }catch (error) {
        res.send({message:error.message});
    }
});

router.get('/getuser',auth, async(req, res) => {
     try {
        const user=await userModel.find();
        if(!user){
            return res.json({message:"no user found"});
        }
        res.json({meassage:"users found",data:user});
    } catch (error) {
        res.send(error.message);
    }
})
//get user by id
router.get('/getuser/:id', async (req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const {id}=req.params;
        const user=await userModel.findById(id);
        if(!user){
            return res.json({message:"user not found"});
        }
        res.json({message:"user found",data:user});
    } catch (error) {
        res.send(error.message);
    }
})
router.post('/adduser', async(req, res) => {
      try{
        const {name,email}=req.body;
    const newUser = new userModel({
    name:name,
    email:email
    });
    if(!newUser){
        return res.json({message:"user not created"});
    }
    await newUser.save();
    res.send(newUser);
    }catch(err){
        res.send(err.message);
    }   
})
router.delete('/deleteuser/:id',auth, async(req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const {id}=req.params;
        const deleted = await userModel.findByIdAndDelete(id);
        if(!deleted){
            return res.json({message:"user not found"});
        }
        res.json({message:"user deleted successfully",data:deleted.name});
    } catch (error) {
        res.send(error.message);
    }
});
router.get('/userbook/:userId',async(req,res)=>{
    try {
        const {userId}=req.params;
        const data=await userModel.findById(userId).populate('AssignedBooks');
        res.json({message:"user books",data:data});
    } catch (error) {
        res.json({message:error.message});
    }
})
router.put('/updateuser/:id',auth, async(req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const{id}=req.params;
        const {name,email}=req.body;
        const updatedUser=await userModel.findByIdAndUpdate(id,{name,email})
        if(!updatedUser){
            return res.json({message:"user not found"});
        }
        res.json({message:"user updated successfully",data:updatedUser});
    } catch (error) {
        res.send(error.message);
    }
});
module.exports=router;