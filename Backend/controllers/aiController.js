const { openRouter, gemini } = require("../config/ai");

const askOpenRouter = async (req, res) => {
  try {
    const { question } = req.body || {};

    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        error: "Enter the question",
      });
    }

    const response = await openRouter.chat.completions.create({
      model: "nvidia/nemotron-3-ultra-550b-a55b",
      messages: [
        {
          role: "user",
          content: question.trim(),
        },
      ],
      max_tokens: 1000,
    });

    return res.status(200).json({
      success: true,
      answer: response.choices?.[0]?.message?.content || "",
    });
  } catch (error) {
    console.error("OpenRouter error:", error);

    return res.status(500).json({
      success: false,
      error: error.message || "OpenRouter request failed",
    });
  }
};

const askGemini = async (req, res) => {
  try {
    const { question } = req.body || {};

    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        error: "Enter the question",
      });
    }

    const response = await gemini.models.generateContent({
      model: "gemini-3.8-flash",
      contents: question.trim(),
    });

    return res.status(200).json({
      success: true,
      answer: response.text || "",
    });
  } catch (error) {
    console.error("Gemini error:", error);

    return res.status(500).json({
      success: false,
      error: error.message || "Gemini request failed",
    });
  }
};

module.exports = { askOpenRouter, askGemini };