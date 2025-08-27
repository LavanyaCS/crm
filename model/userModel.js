const mongoose = require("mongoose");
// const customerSchema = new mongoose.Schema({
// name:{
//     type:String,
//     required:true
// },
// contact_info: {
//       email: { type: String },
//       phone: { type: String }
//     },
//  status: { type: String, enum: ["active", "inactive"], default: "active" }
// });

// const caseSchema = new mongoose.Schema({
//     customer_id:{
//         type:String,
//         required:true
//     },
//     assigned_to:{
//     type:String,
//     required:true
// },priority:{

//     type:String,
//     required:true
// },
// status:{

//     type:String,
//     required:true
// },
// created_at:{

//     type:String,
//     required:true
// }
// })
const userModel = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minLength: 6
    },
    role: {
        type: String,
        required: true,
        enum: ["admin", "user", "manager"]
    },
    customers: [{ type: mongoose.Schema.Types.ObjectId, ref: "Customer" }],
    cases: [{ type: mongoose.Schema.Types.ObjectId, ref: "Case" }]

}, { versionKey: false })

const UsersData = mongoose.model("Users", userModel);
module.exports = UsersData;