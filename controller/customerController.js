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

module.exports = { getCustomerInfo }