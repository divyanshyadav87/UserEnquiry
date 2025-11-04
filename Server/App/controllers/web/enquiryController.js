const enquiryModel = require('../../models/enquiry.model');
let enquiryInsert = (req,res)=>{
    let {name,email,phone,message}=req.body;
    let enquiry = new enquiryModel({
        name,
        email,
        phone,
        message
    }); 
    enquiry.save().then((data)=>{
        res.status(200).json({message:"Enquiry Submitted Successfully",data:data});
    }).catch((err)=>{
        res.status(500).json({message:"Error in Submitting Enquiry",error:err});
    });
}

let enquiryList = async(req,res)=>{
    let enquiry = await enquiryModel.find();
    res.send({status:1, enquiry: enquiry});
}
let enquiryDelete = async(req,res)=>{
    let enquiry = await enquiryModel.findByIdAndDelete(req.params.id);
    res.send({status:1, message: "Enquiry Deleted Successfully"});
}

let enquirySingleRow = async(req,res)=>{
    let enId=req.params.id;
    let enquiry=await enquiryModel.findOne({_id:enId});
    res.send({status:1, enquiry});
}

let updateRow = async(req,res)=>{
    let enquiryId=req.params.id;
    let {name,email,phone,message}=req.body;
    let updateObj={
        name,
        email,
        phone,
        message
    };
    let updateRes = await enquiryModel.updateOne({_id:enquiryId},updateObj);
    res.send({status:1, message:"Enquiry Updated Successfully", updateRes});
}


module.exports={enquiryInsert , enquiryList , enquiryDelete, enquirySingleRow,updateRow};