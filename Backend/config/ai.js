const OpenAI = require('openai');
const {GoogleGenAI} = require('@google/genai')
const openRouter = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: 'https://openrouter.ai/api/v1'
});
const gemini = new GoogleGenAI({
    apikey : process.GEMINI_API_KEY
})

module.exports = {openRouter,gemini};