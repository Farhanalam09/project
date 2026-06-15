import mongoose from "mongoose"

import {dbName}from "../constants.js"

const connectDB=async()=>{
    try{
        console.log("URI:", process.env.MONGODB_URI);
        await mongoose.connect
        (process.env.MONGODB_URI);

        console.log("MongoDB connected")
        
       
    }
    catch(error){
        console.log("Mongoose connection error",error)
        process.exit(1);

    }

}
export default connectDB;