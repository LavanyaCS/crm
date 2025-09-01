const express = require("express");
const { getCaseInfo, getCaseInfoById, createCaseInfo, updateCaseInfo, deleteCaseInfo } = require("../controllers/caseController");
const authMiddleware = require("../middlewares/authMiddleware");
const router = express.Router();

router.get("/user/:userId/case/",getCaseInfo);
router.get("/user/:userId/case/:caseId",getCaseInfoById);
router.post("/user/:userId/case/",authMiddleware(["admin","manager"]),createCaseInfo);
router.put("/user/:userId/case/:caseId",authMiddleware(["admin","manager"]),updateCaseInfo);
router.delete("/user/:userId/case/:caseId",authMiddleware(["admin","manager"]),deleteCaseInfo);

module.exports = router;