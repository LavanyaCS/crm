const mongoose = require("mongoose");
const customerSchema = new mongoose.Schema({
name:{
    type:String,
    required:true
},
contact_info: {
      email: { type: String },
      phone: { type: String }
    },
 status: { type: String, enum: ["active", "inactive"], default: "active" }
});

const Customer = mongoose.model("Customer",customerSchema);
module.exports = Customer;