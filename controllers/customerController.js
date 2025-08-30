const User = require("../models/userModel");
const Customer = require("../models/customerModel");
const mongoose = require("mongoose");


const getCustomerInfo = async (req, res) => {
    try {
        const { userId } = req.params
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "Customer Info", customerinfo: user.customers });

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}

const getCustomerInfoById = async (req, res) => {
    try {
        const { userId, customerId } = req.params;
        const user = await User.findById(userId).populate("customers");
        if (!user) {
            return res.status(404).json({ message: "user is not found" });
        }
        // const  { customerId } =  req.params;
        const customer = await user.customers.find(data => data._id.toString() === customerId);
        if (!customer) {
            return res.status(404).json({ message: "Customer is not found" });
        }
        res.status(200).json({ message: "Customer Information", customerInfoById: customer })
    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}

//Create a Customer
const createCustomerInfo = async (req, res) => {

    try {
        const { userId, customerId } = req.params;
        const { name,
            contact_info = {},
            status } = req.body;
        const { email, phone } = contact_info;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "user is not found" });
        }

        if (!name || !email || !phone || !status) {
            return res.status(400).json({ message: "All field is required to fill" });
        }
        const newCustomer = await Customer.create({
            name,
            contact_info: { email, phone },
            status
        });
        user.customers.push(newCustomer._id);
        await user.save();
        const updatedUser = await User.findById(userId).populate("customers");

        res.status(201).json({ message: "Customer Created Successfully", 
            customerInfo: newCustomer,
        user:updatedUser
    });

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}
//Update a Customer
const updateCustomerInfo = async (req,res) => {
    try {
         const { userId, customerId } = req.params;
    const { name, contact_info = {}, status } = req.body;
    const { email, phone } = contact_info;
    //Validate Id
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId format" });
    }
    if (!mongoose.Types.ObjectId.isValid(customerId)) {
      return res.status(400).json({ message: "Invalid customerId format" });
    }
    //user by customer
    const user = await User.findOne({_id:userId,customers:customerId});
     if (!user) {
      return res.status(404).json({ message: "Customer not found for this user" });
    }

const updateFields = {};
     if (name) updateFields.name = name;
    if (email) updateFields["contact_info.email"] = email;
    if (phone) updateFields["contact_info.phone"] = phone;
    if (status) updateFields.status = status;


if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({ message: "No valid fields provided for update" });
    }
        const updatedCustomer = await Customer.findByIdAndUpdate(
             customerId ,
      {$set: updateFields},
      { new: true, runValidators: true } // return updated doc
    );
     if (!updatedCustomer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    // const updatedCustomer = updateCustomer.customers.id(customerId);
    res.status(200).json({
      message: "Customer updated successfully",
      customerInfo: updatedCustomer
    });
    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    } 
}
const deleteCustomerInfo = async (req,res) => {
    try {
         const { userId, customerId } = req.params;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User is not found" });
        }
          const customerExists = user.customers.includes(customerId);
    if (!customerExists) {
      return res.status(404).json({ message: "Customer not found for this user" });
    }
        const updatedCustomer = await User.findByIdAndUpdate(
        userId,
        { $pull : {customers:customerId}},
        {new:true}
        );
 if (!updatedCustomer) {
      return res.status(404).json({ message: "User or Customer not found" });
    }
    res.status(200).json({
      message: "Customer deleted successfully",
      customerInfo: updatedCustomer
    });
            }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    } 


}
module.exports = { getCustomerInfo, getCustomerInfoById, createCustomerInfo,updateCustomerInfo,deleteCustomerInfo}