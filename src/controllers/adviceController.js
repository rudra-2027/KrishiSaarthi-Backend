import { getWeatherWithLocation } from "../services/getWeatherWithLocation.js";
import { getCropPrices } from "../services/cropPriceService.js";
import { getGeminiAdvice } from "../services/geminiService.js";
import { buildPrompt, buildChatPrompt } from "../utils/promptBuilder.js";
import { getSoilData } from "../services/soilService.js";
import { saveAdviceHistory, getAdviceHistory } from "../services/firebaseService.js";


export const getAdvice = async (req, res) => {
  try {
    const { latitude, longitude, lang } = req.body;

    const userId = req.user.uid;

    const weather = await getWeatherWithLocation(latitude, longitude);
    
    const cropPrices = await getCropPrices(weather.location);
    console.log(weather);
    // console.log(soil);
    console.log(cropPrices);




    const prompt = buildPrompt({
      userId,
      latitude,
      longitude,
      location: weather.location,
      weather,
      lang,
      // ph: soil.ph,
      // clay: soil.clay,
      // organicCarbon: soil.organicCarbon,
      // sand: soil.sand,
      // silt: soil.silt,
      cropPrices,
    });

    console.log("Generated Prompt:", prompt);

    const advice = await getGeminiAdvice(prompt);
    console.log("Gemini Advice:", advice);

    await saveAdviceHistory(userId, {
      location: weather.location,
      latitude,
      longitude,
      lang,
      weather,
      // soil,
      cropPrices,
      advice,
      type: "initial"
    });

    res.json({
      status: "success",
      data: {
        user: userId,
        location: weather.location,
        weather,
        cropPrices,
        advice,
      },
    });

  } catch (error) {
    console.error(" Error in getAdvice:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};


export const chatWithAdvice = async (req, res) => {
  try {
    const { message,lang } = req.body;
    const userId = req.user.uid;

    const history = await getAdviceHistory(userId, 5);

    const prompt = buildChatPrompt({
      userId,
      history,
      lang,
      message
    });

    const reply = await getGeminiAdvice(prompt);

    await saveAdviceHistory(userId, {
      userMessage: message,
      advice: reply,
      type: "chat"
    });

    res.json({
      status: "success",
      data: { reply }
    });

  } catch (error) {
    console.error("Error in chatWithAdvice:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const fetchAdviceHistory = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { limit } = req.query;

    const history = await getAdviceHistory(userId, parseInt(limit) || 10);

    res.json({
      status: "success",
      data: history
    });
  } catch (error) {
    console.error("Error fetching advice history:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
