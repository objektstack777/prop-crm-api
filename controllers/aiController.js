require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

console.log("Gemini key prefix:", process.env.GEMINI_API_KEY?.substring(0, 8));

function cleanJson(text) {
  return text.replace(/```json/g, "").replace(/```/g, "").trim();
}

async function generateMockProperty(req, res) {
  try {
    const prompt = `
    You are an AI assistant for a Singapore property CRM.

    Generate one mock property record.

    Return ONLY valid JSON with this schema:
    {
      "propertyName": "string",
      "propertyType": "string",
      "price": number,
      "bedrooms": number,
      "bathrooms": number,
      "status": "active"
    }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    const text = cleanJson(response.text);

    return res.json({
      message: "AI mock property generated",
      source: "gemini",
      data: JSON.parse(text)
    });
  } catch (error) {
    return res.json({
      message: "AI mock property generated",
      source: "fallback",
      note: "Fallback used because Gemini API key/authentication was unavailable.",
      data: {
        propertyName: "Marina Bay Residences",
        propertyType: "Condominium",
        price: 1880000,
        bedrooms: 2,
        bathrooms: 2,
        status: "active"
      }
    });
  }
}

async function generateMongoQuery(req, res) {
  try {
    const { searchText } = req.body;

    const prompt = `
You are an AI assistant that converts natural language into MongoDB query JSON.

User request: "${searchText}"

Return ONLY valid JSON.
Example:
{
  "propertyType": "Condominium"
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    const text = cleanJson(response.text);

    return res.json({
      message: "AI Mongo query generated",
      source: "gemini",
      query: JSON.parse(text)
    });
   } catch (error) {
    return res.status(200).json({
      message: "AI mock property generated",
      source: "fallback",
      note: "Fallback used because Gemini API call or JSON parsing failed.",
      error: error.message,
      data: {
        propertyName: "Marina Bay Residences",
        propertyType: "Condominium",
        price: 1880000,
        bedrooms: 2,
        bathrooms: 2,
        status: "active"
      }
    });
  }
}

module.exports = {
  generateMockProperty,
  generateMongoQuery
};