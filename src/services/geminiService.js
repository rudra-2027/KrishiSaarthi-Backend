import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not in .env file.");
}

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);


export const getGeminiAdvice = async (prompt) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });


    const result = await model.generateContent(prompt);

    const mainText = result?.response?.candidates?.[0]?.content?.parts?.[0]?.text
      || result?.response?.text()
      || "No response text found";

    // console.log("Gemini Response:", mainText);

    return mainText;

  } catch (error) {
    console.error(" Gemini API Error:", error.message);
    return "Sorry, I could not generate advice at the moment.";
  }
};
