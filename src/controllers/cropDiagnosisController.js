import fs from "fs";
import { getCropDiagnosis } from "../services/cropDiagnosisService.js";
import { getGeminiAdvice } from "../services/geminiService.js";
import { getWeatherWithLocation } from "../services/getWeatherWithLocation.js";
import { getSoilData } from "../services/soilService.js";

export const diagnoseCrop = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const { latitude, longitude, ph,lang } = req.body;

    // Step 1: Crop disease prediction



    const prediction = await getCropDiagnosis(req.file.path);

    const diseaseName = prediction.predicted_class;
    const confidence = prediction.confidence;

    console.log(diseaseName);
    console.log(confidence);

    // Step 2: Weather data
    let weather = null;
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);
    if (!isNaN(lat) && !isNaN(lon)) {
      weather = await getWeatherWithLocation(lat, lon);
    }

    // Step 3: Soil data
    let soilData = {};
    if (ph) {
      soilData.ph = ph;
    } else if (!isNaN(lat) && !isNaN(lon)) {
      try {
        soilData = await getSoilData(lat, lon);
      } catch (err) {
        console.warn(" Soil data fetch failed:", err.message);
        soilData = { ph: "Unknown" };
      }
    } else {
      soilData = { ph: "Unknown" };
    }

    // Step 4: Build prompt for Gemini
    const prompt = `
    A farmer uploaded a crop image. 
    The AI model detected:
    - Disease: ${diseaseName}
    - Confidence: ${(confidence * 100).toFixed(2)}%
    - Language Preference: ${lang || "English"}
    ${weather
        ? `Current weather at the farm:
       - Location: ${weather.location}
       - Temperature: ${weather.temp} °C
       - Humidity: ${weather.humidity} %
       - Condition: ${weather.description}`
        : "Weather data was not available for this request."}

    Soil information:
    - pH level: ${soilData.ph || "Unknown"}
    - Organic carbon: ${soilData.organicCarbon || "Unknown"}
    - Texture: Sand ${soilData.sand || "?"}%, Silt ${soilData.silt || "?"}%, Clay ${soilData.clay || "?"}%

    Please act as an agricultural expert and suggest:
    1. Recommended pesticides (with exact names or common brands available in India).
    2. Recommended fertilizers based on soil pH, organic matter, and weather.
    3. Additional farming practices (watering, pruning, soil treatment).
    4. Preventive measures considering the weather, disease, and soil condition.

    Format the response as plain text (no markdown, no bold).
    Use simple farmer-friendly language.
    `;

    // Step 5: Get Gemini advice
    let advice = "No advice available right now.";
    try {
      advice = await getGeminiAdvice(prompt);
    } catch (err) {
      console.warn(" Gemini advice fetch failed:", err.message);
    }

    // Step 6: Cleanup uploaded file
    fs.unlink(req.file.path, (err) => {
      if (err) console.warn(" Failed to delete uploaded file:", err.message);
    });

    // Step 7: Send response
    res.json({
      status: "success",
      data: {
        prediction: { disease: diseaseName, confidence },
        weather,
        soil: soilData,
        advice,
      },
    });
  } catch (error) {
    console.error(" DiagnoseCrop Error:", error.message);
    res.status(500).json({ error: "Failed to diagnose crop" });
  }
};
