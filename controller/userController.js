const userData = require("../model/userModel");

const state = { currentUser: null };

const registerUser = async(req,res) => {
    const {name,email,password,role,customers,cases} = req.body;
    try{
        if(!name || !email || !password || !role)
            {
            return res.status(400).json({message:"All Field are required"});
        }
        const existingEmail = await userData.findOne({email});
        if(existingEmail){
            return res.status(400).status({message:"User is already registered with us"});
        } 
        const newUser = new userData ({
            name,email,password,role,
            customers: customers || [],
            cases:cases || []
        });
        await newUser.save();
        res.status(201).json({message:"User Registered Successfully",userInfo:newUser});

    }catch{
        res.status(500).json({message:"Server Error"});
    }
}

const loginUser = async(req,res) => {
    const {email,password} = req.body;
    try{
        const loggedUser = await userData.findOne({email,password});
        if(!loggedUser){
            return res.status(401).json({message:"Invalid email and password "});
        }

        // state.currentUser = loggedUser;
        res.status(200).json({message:"User Logged successfully",userInfo:loggedUser});


        }catch{
        res.status(500).json({message:"Server Error"});
    }
    
}
module.exports = { registerUser,loginUser,state }