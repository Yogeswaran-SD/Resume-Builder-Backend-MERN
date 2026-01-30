import mongoose from "mongoose";


const connectdb = async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/res-builder")
        console.log("Database connected Successfully")

    }catch(erro){
        console.log('error vanthuduchiii')
    }
}

export default connectdb