import mongoose from "mongoose";    

const doctorSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
    },
    salary : {
        type : Number,
        required : true,
    },
    department : {
        type : String,
        required : true,
    },
    phone : {
        type : String,
        required : true,
    },
    email : {
        type : String,
        required : true,
    },
    qualification : {
        type : String,
        required : true,
    },
    experienceInYears : {
        type : String,
        default: 0,
        required : true,
    },
    worksInHospitals : 
    // {
    //     type : [mongoose.Schema.Types.ObjectId],
    //     ref : "Hospital",
    // },
    [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Hospital",
        },
        
    ],


} , {timestamps : true})

export const Doctor = mongoose.model("Doctor" , doctorSchema)