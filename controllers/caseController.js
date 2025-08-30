const User = require("../models/userModel");
const Case = require("../models/caseModel");
const mongoose = require("mongoose");


const getCaseInfo = async(req,res) => {
    try{
        const {userId} = req.params;
        const user = await User.findById(userId);
         if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({
            message:"Case Information",
            caseInfo:user.cases
        })

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}
const getCaseInfoById = async(req,res) => {
    try{
        const { userId,caseId } = req.params;
        const user = await User.findById(userId);
  if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const userCase = user.cases.find(data => data._id.toString() === caseId);

if (!userCase) {
            return res.status(404).json({ message: "Case not found" });
        }
res.status(200).json({message:"Case Information of case id",
    caseIdInfo:userCase
})

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}
const createCaseInfo = async(req,res) => {
    try{
        const {userId,caseId} = req.params;
        const { priority,status,customer_id,assigned_to,created_at} = req.body;
        const user = await User.findById(userId);
                if (!user) {
            return res.status(404).json({ message: "user is not found" });
        }
if(!priority || !status ){
    return res.status(400).json({ message: "All field is required to fill" });
}
const newCase = await Case.create({
    priority,status,created_at:created_at || Date.now(),assigned_to,customer_id
});
user.cases.push(newCase._id);
await user.save();
const updatedUser =await User.findById(userId).populate("cases");
const populatedCase = await Case.findById(newCase._id).populate("customer_id", "name contact_info status").populate("assigned_to", "name email");

res.status(201).json({
    message:"Case Created Successfully",
    caseInfo : populatedCase,
    userInfo:updatedUser
})

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}
const updateCaseInfo = async(req,res) => {
    try{
        const {userId,caseId} = req.params;
        const { customer_id,assigned_to,priority,status,created_at,updated_at} = req.body;
        //Validate ID
        if (!mongoose.Types.ObjectId.isValid(userId)) {
              return res.status(400).json({ message: "Invalid userId format" });
            }
            if (!mongoose.Types.ObjectId.isValid(caseId)) {
              return res.status(400).json({ message: "Invalid caseId format" });
            }
            //user by case id
            const user = await User.findOne({_id:userId,cases:caseId});
            if (!user) {
      return res.status(404).json({ message: "Case not found for this user" });
    }
    const updateFields = {};
    if(priority) updateFields.priority = priority;
    if(status) updateFields.status = status;
    if(customer_id) updateFields.customer_id = customer_id;
    if(assigned_to) updateFields.assigned_to = assigned_to;
    
if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({ message: "No valid fields provided for update" });
    }
const updatedCase = await Case.findByIdAndUpdate(
    caseId,
    {$set:updateFields},
     { new: true, runValidators: true } 
);
if(!updatedCase){
     return res.status(404).json({ message: "Case not found" });
}
    res.status(200).json({
      message: "Case updated successfully",
      customerInfo: updatedCase
    });
}
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}
const deleteCaseInfo = async(req,res) => {
    try{
        const {userId,caseId} = req.params;
        const user = await User.findById(userId);
        if(!user){
            return res.status(404).json({message:"No User is found"});
        }
        const caseExists = user.cases.includes(caseId);
         if (!caseExists) {
      return res.status(404).json({ message: "Case not found for this user" });
    }
    const updatedCase = await User.findByIdAndUpdate(
        userId,{
            $pull:{cases: caseId}
        },
        {new:true}
    )
    res.status(200).json({
        message:"Case deleted successfully",
        caseInfo:updatedCase
    });

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}

module.exports = {
    getCaseInfo,
    getCaseInfoById,
    createCaseInfo,
    updateCaseInfo,
    deleteCaseInfo
};