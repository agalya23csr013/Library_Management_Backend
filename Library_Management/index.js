const express = require('express');
const mongoose=require('mongoose');
const cookieParser = require('cookie-parser');
const connectDB=require('./Connection/connect');
const app = express();
app.use(cookieParser());
app.use(express.json());
const adminRoute = require('./routes/AdminRoute');
const bookRoute = require('./routes/BookRoute');
const userRoute = require('./routes/UserRoute');
app.use('/', bookRoute);
app.use('/', userRoute);
app.use('/', adminRoute);
connectDB().then(()=>{
    app.listen(5000,()=>{
    console.log("server is running on port http://localhost:5000");
})
})