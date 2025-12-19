const express=require('express');
const router=express.Router();
const mongoose=require('mongoose');
const bookModel=require('../Models/BookModel');
const auth=require('../Middleware/Auth');
router.get('/book',auth, async(req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const book = await bookModel.find();
        res.json(book);
        if(!book){
            return res.json({message:"no book found"});
        }
    } catch (error) {
        res.send(error.message);
    }
})
//get book by id
router.get('/book/:id',auth, async (req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const {id}=req.params;
        const book=await bookModel.findById(id);
        if(!book){
            return res.json({message:"book not found"});
        }
        res.json({message:"book found",data:book});
    } catch (error) {
        res.send(error.message);
    }
});
router.post('/addbook', async(req, res) => {
    try {
        const {name,author,isavailable}=req.body;
        const newBook=new bookModel({
            name:name,
            author:author,
            isavailable:isavailable
        });
        if(!newBook){
        return res.json({message:"book not created"});
    }
        await newBook.save();
        res.send(newBook);
    } catch (error) {
        res.send(error.message)
    }
})
router.delete('/deletebook/:id',auth,async (req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const {id}=req.params;
        const deleted = await bookModel.findByIdAndDelete(id);
        if(!deleted){
            return  res.json({message:"book not found"});
        }
        res.json({message:"book deleted successfully",data:deleted.name});
    } catch (error) {
        res.send(error.message);
    }
});
router.put('/updatebook/:id', auth,async(req, res) => {
    try{
        const loggeduser=req.user;
        console.log(loggeduser);
    const {id}=req.params;
    const {name,author,isavailable}=req.body;
    const updatedBook=await bookModel.findByIdAndUpdate(id,{name,author,isavailable})
        if(!updatedBook){
            return res.json({message:"book not found"});
        }
        res.json({message:"book updated successfully",data:updatedBook});
    } catch (error) {
        res.send(error.message);
    }
}); 
module.exports=router;