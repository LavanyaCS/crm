const userModel = require("../model/userModel");

const getCaseInfo = async(req,res) => {
    try{
        const userId = req.params;
        const getCase = await 

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}
const getCaseInfoById = async(req,res) => {
    try{

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}
const createCaseInfo = async(req,res) => {
    try{

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}
const updateCaseInfo = async(req,res) => {
    try{

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}
const deleteCaseInfo = async(req,res) => {
    try{

    }
    catch (err) {
        res.status(500).json({ message: `${err.message}` })
    }
}

module.exports = {getCaseInfo,getCaseInfoById,createCaseInfo,updateCaseInfo,deleteCaseInfo};