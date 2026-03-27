import mongoose from "mongoose";    

const patientSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
    },
    age : {
        type : Number,
        required : true,
    },
    gender : {
        type : String,
        enum : ["Male" , "Female" , "Other"],
        required : true,
    },
    admittedIn:{
        type:mongoose.Schema.type.ObjectId,
        ref:"Hospital",
        required:true,
    },
    address : {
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
    bloodGroup : {
        type : String,
        required : true,
    },
    emergencyContact : {
        type : String,
        required : true,
    },
    medicalHistory : {
        type : String,
        required : true,
    },
    allergies : {
        type : String,
        required : true,
    },
    medications : {
        type : String,
        required : true,
    },
    familyHistory : {
        type : String,
        required : true,
    },
    surgeryHistory : {
        type : String,
        required : true,
    },
    currentMedication : {
        type : String,
        required : true,
    },
    currentAllergies : {
        type : String,
        required : true,
    },
    diagonedWith : {
        type : String,
        required : true,
    },
} , {timestamps : true})

export const Patient = mongoose.model("Patient" , patientSchema)