const express = require("express");
const { getCustomerInfo, getCustomerInfoById } = require("../controller/customerController");
const router = express.Router();

router.get("/user/:userId/customer",getCustomerInfo);
router.get("/user/:userId/customer/:customer_id",getCustomerInfoById);

module.exports = router;