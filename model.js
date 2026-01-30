import mongoose from "mongoose";

const resumeschema = new mongoose.Schema({

    name:String,
    email:String,
    password:String,
    number:String,
    education:String,
    workexperience:String

})

const Resume = mongoose.model('resume' ,resumeschema)

export default Resume