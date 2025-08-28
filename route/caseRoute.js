const express = require("express");
const { getCaseInfo, getCaseInfoById, createCaseInfo, updateCaseInfo, deleteCaseInfo } = require("../controller/caseController");
const router = express.Router();

router.get("/user/:userId/case",getCaseInfo);
router.get("/user/:userId/case/:caseId",getCaseInfoById);
router.post("/user/:userId/case/",createCaseInfo);
router.put("/user/:userId/case/:caseId",updateCaseInfo);
router.delete("/user/:userId/case/:caseId",deleteCaseInfo);

module.exports = router;