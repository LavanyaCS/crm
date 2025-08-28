const express = require("express");
const { getCustomerInfo, getCustomerInfoById, createCustomerInfo, updateCustomerInfo, deleteCustomerInfo } = require("../controller/customerController");
const router = express.Router();

router.get("/user/:userId/customer",getCustomerInfo);
router.get("/user/:userId/customer/:customerId",getCustomerInfoById);
router.post("/user/:userId/customer/",createCustomerInfo);
router.put("/user/:userId/customer/:customerId",updateCustomerInfo);
router.delete("/user/:userId/customer/:customerId",deleteCustomerInfo);

module.exports = router;