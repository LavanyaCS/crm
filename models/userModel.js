const mongoose = require("mongoose");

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

const User = mongoose.model("User", userModel);
module.exports = User;