const express = require("express");
const { getCustomerInfo } = require("../controller/customerController");
const router = express.Router();

router.get("/user/:userId/customers",getCustomerInfo);

module.exports = router;