import mongoose from "mongoose";    

const hospitalSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    address:{
        type:String,
        required:true,
    },
    phone:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    website:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    logo:{
        type:String,
        required:true,
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    doctors:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:"Doctor",
    },
    patients:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:"Patient",
    },
    medicalRecords:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:"MedicalRecord",
    },
} , {timestamps : true})

export const Hospital = mongoose.model("Hospital" , hospitalSchema)