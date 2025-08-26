const mongoose = require("mongoose");
const customerSchema = new mongoose.Schema({
name:{
    type:String,
    required:true
},
contact_info:{
    type:String,
    required:true
},
status:{
    type:String,
    required:true
}
});

const caseSchema = new mongoose.Schema({
    customer_id:{
        type:String,
        required:true
    },
    assigned_to:{
    type:String,
    required:true
},priority:{
    
    type:String,
    required:true
},
status:{
    
    type:String,
    required:true
},
created_at:{
    
    type:String,
    required:true
}
})
const userModel = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true
    },
    customers:[customerSchema],
    cases:[caseSchema],
    
}, { versionKey: false }  )

const UsersData = mongoose.model("Users",userModel);
module.exports = UsersData;