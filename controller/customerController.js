const userModel = require("../model/userModel");

const getCustomerInfo = async (req, res) => {
    try {
        const { userId } = req.params
        const user = await userModel.findById(userId);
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
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "user is not found" });
        }
        // const  { customerId } =  req.params;
        const customer = await user.customers.id(customerId);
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
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "user is not found" });
        }

        if (!name || !email || !phone || !status) {
            return res.status(400).json({ message: "All field is required to fill" });
        }
        const newCustomer = ({
            name,
            contact_info: { email, phone },
            status
        });
        user.customers.push(newCustomer);
        await user.save();
        res.status(201).json({ message: "Customer Created Successfully", customerInfo: user.customers[user.customers.length - 1] });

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
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User is not found" });
        }
        if(!user.customers.id(customerId)){
            return res.status(403).json({ message: "Customer does not belong to this user" });
        }

        const updateCustomer = await userModel.findOneAndUpdate(
              { _id: userId, "customers._id": customerId },
      {
        $set: {
          ...(name && { "customers.$.name": name }),
          ...(email && { "customers.$.contact_info.email": email }),
          ...(phone && { "customers.$.contact_info.phone": phone }),
          ...(status && { "customers.$.status": status }),
        }
      },
      { new: true, runValidators: true } // return updated doc
    );
     if (!updateCustomer) {
      return res.status(404).json({ message: "User or Customer not found" });
    }
    const updatedCustomer = updateCustomer.customers.id(customerId);
    res.status(200).json({
      message: "Customer updated successfully",
      customerInfo: updatedCustomer
    });
    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    } 
}
const deleteCustomerInfo = async ( req,res ) => {
    try {
         const { userId, customerId } = req.params;
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User is not found" });
        }
        const deleteCustomers = await userModel.findByIdAndUpdate(
        userId,{ $pull : {customers:{_id:customerId}}},
        {new:true}
        );
 if (!deleteCustomers) {
      return res.status(404).json({ message: "User or Customer not found" });
    }
    res.status(200).json({
      message: "Customer deleted successfully",
      customerInfo: deleteCustomers
    });

            }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    } 


}
module.exports = { getCustomerInfo, getCustomerInfoById, createCustomerInfo,updateCustomerInfo,deleteCustomerInfo}