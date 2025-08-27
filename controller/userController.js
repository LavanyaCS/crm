const userData = require("../model/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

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
            return res.status(400).json({message:"User is already registered with us"});
        } 
        const hashPassword = await bcrypt.hash(password,10);

        const newUser = new userData ({
            name,email,password:hashPassword,role,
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
        const loggedUser = await userData.findOne({email});
        if(!loggedUser){
            return res.status(404).json({message:"User Account not found "});
        }
        // compare password with bcrypt
    const passwordMatch = await bcrypt.compare(password, loggedUser.password);
    if (!passwordMatch) {
      return res.status(404).json({ message: "Password is not matched" });
    }
        state.currentUser = loggedUser;
        const token = jwt.sign(
            {userId:loggedUser._id,name:loggedUser.name,password:loggedUser.password,role:loggedUser.role},
            process.env.JWT_SECRET_KEY,
            {expiresIn: "24h"}
        )
        res.status(200).json({message:"User Logged successfully",userInfo:loggedUser,token:token});


        }catch{
        res.status(500).json({message:"Server Error"});
    }
    
}
module.exports = { registerUser,loginUser,state }