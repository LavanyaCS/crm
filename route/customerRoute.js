const express = require("express");
const { getCustomerInfo, getCustomerInfoById, createCustomerInfo, updateCustomerInfo, deleteCustomerInfo } = require("../controllers/customerController");
const authMiddleware = require("../middlewares/authMiddleware");
const router = express.Router();

router.get("/user/:userId/customer/",getCustomerInfo);
router.get("/user/:userId/customer/:customerId",authMiddleware(["admin","manager"]),getCustomerInfoById);
router.post("/user/:userId/customer/",authMiddleware(["admin"]),createCustomerInfo);
router.put("/user/:userId/customer/:customerId",authMiddleware(["admin","manager"]),updateCustomerInfo);
router.delete("/user/:userId/customer/:customerId",authMiddleware(["admin"]),deleteCustomerInfo);

module.exports = router;