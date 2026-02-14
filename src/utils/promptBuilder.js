// Initial structured advice
export const buildPrompt = ({
  userId,
  latitude,
  longitude,
  location,
  weather,
  lang,
  crops_list,
  ph,
  clay,
  organicCarbon,
  sand,
  silt,
  cropPrices,
}) => {
  return `
Farmer ID: ${userId}
Location: ${location} (${latitude}, ${longitude})
Weather: ${weather.temp}°C, ${weather.humidity}% humidity, ${weather.description}
Soil: pH ${ph}, clay ${clay}%, sand ${sand}%, silt ${silt}%, organic carbon ${organicCarbon}%
Crop Prices: ${JSON.stringify(cropPrices)}
Language Preference: ${lang || "English"}
Available Crops: ${crops_list || "Wheat, Rice, Maize"}

You are an experienced agronomist advising smallholder farmers.

Instructions:
1. Recommend ONE best crop from the list: ${crops_list || "Wheat, Rice, Maize"}
2. Explain why this crop is best for these conditions
3. Provide expected yield per acre/hectare
4. Give approximate profit margin percentages
5. List sustainability benefits and best practices

Format response:
- RECOMMENDED CROP: [crop name]
- REASON: [short explanation]
- EXPECTED YIELD: [numbers]
- PROFIT MARGIN: [percentage]
- SUSTAINABILITY: [benefits]
- BEST PRACTICES: [actionable tips]

Rules:
- Avoid markdown or bold formatting
- Use simple farming language
  `;
};


export const buildChatPrompt = ({ userId, history,lang, message }) => {
  return `
  Farmer ID: ${userId}
  Previous advice history: ${JSON.stringify(history, null, 2)}

  Farmer says: "${message}"
  Language Preference: ${lang || "English"}

  You are an agronomist chatbot. Respond in simple farming language.
  Keep answers short, practical, and specific for smallholder farmers.
  `;
};
