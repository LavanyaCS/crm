const userModel = require("../model/userModel");

const getCustomerInfo = async(req,res) => {
    try{
        const { userId } = req.params
    const user = await userModel.findById(userId);
    if(!user){
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({message:"Customer Info",customerinfo:user.customers});

    }
catch(err){
    res.status(500).json({message:`${err.message}`})
}}

const getCustomerInfoById = async (req,res) => {
try{
    const { userId, customerId } =req.params;
    const user = await userModel.findById(userId);
    if(!user){
        return res.status(404).json({message:"user is not found"});
    }
    // const  { customerId } =  req.params;
    const customer = await user.customers.id(customerId);
    if(!customer){
        return res.status(404).json({message:"Customer is not found"});
    }
    res.status(200).json({message:"Customer Information",customerInfoById:customer})
    }
catch(err){
    res.status(500).json({message:`${err.message}`})
}}

module.exports = { getCustomerInfo,getCustomerInfoById }