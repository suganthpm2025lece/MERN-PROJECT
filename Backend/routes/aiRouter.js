const express = require("express");
const aiRouter = express.Router();   

const { askOpenRouter,askGemini} = require("../controllers/aiController");

const router = express.Router();

router.post("/openrouter", askOpenRouter);
router.post("/gemini", askGemini);

module.exports = router;