import mongoose from "mongoose";

const CompanyInfoSchema = new mongoose.Schema({
    companyName :{
        type : String,
        required : true,
    },
    taxNumber : {
        type : String,
        default: "",
    },
    commercialRegister:{
        type : String,
        default: "",
    },
    mainActivity : {
        type : String,
        default: ""
    },
    email : {
        type : String,
        default: ""
    },
    phoneNumber : {
        type : String,
        default: ""
    },
    address:{
        type : String,
        default: ""
    },
    logoUrl :{
        type :String
    },
},{timestamps : true})

export const CampanyInfoModel = mongoose.model("CompanyInfo" ,CompanyInfoSchema)