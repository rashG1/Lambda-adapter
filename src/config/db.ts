import mongoose from "mongoose";

export const connectDatabase =async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL||"mongodb://mongo.internal.local:27017/database");
        console.log("database succesfully Connected");
    }catch(err){
        console.log("Error in connecting database");
        // throw err;
    }
};
