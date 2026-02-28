const openai = require("openai");

// Initialize OpenAI if needed
// openai.apiKey = process.env.OPENAI_API_KEY;

// Dummy AI function for explanation
const getAIExplanation = async (text) => {
  try {
    // Normally here you call OpenAI GPT / ChatGPT API
    // Example:
    // const response = await openai.responses.create({
    //   model: "gpt-4.1-mini",
    //   input: text
    // });
    // return response.output_text;

    // For now, return dummy text
    return `AI Explanation: ${text}`;
  } catch (error) {
    console.error("AI Service Error:", error.message);
    return null;
  }
};

module.exports = { getAIExplanation };