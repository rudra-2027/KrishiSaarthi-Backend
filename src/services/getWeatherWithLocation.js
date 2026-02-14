import axios from "axios";
import dotenv from "dotenv";
dotenv.config();
export const getWeatherWithLocation = async (lat, lon) => {
  try {
    const openWeatherKey = process.env.OPENWEATHER_API_KEY;
    const geoKey = process.env.OPENCAGE_API_KEY;


    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${openWeatherKey}&units=metric`;
    const weatherRes = await axios.get(weatherUrl);
    // console.log("Weather data is -> ", weatherRes);


    const weatherData = {
      temp: weatherRes.data.main.temp,
      humidity: weatherRes.data.main.humidity,
      description: weatherRes.data.weather[0].description,
      city: weatherRes.data.name || "Unknown"
    };
    // console.log(weatherData);


    const geoUrl = `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lon}&key=${geoKey}`;
    const geoRes = await axios.get(geoUrl);
    // console.log(geoUrl);
    // console.log(geoRes);

    const components = geoRes.data?.results?.[0]?.components || {};
    console.log(components);


    const location = components.village || components.town || components.city || components.state_district || weatherData.city;
    console.log(location);


    return {
      ...weatherData,
      location
    };

  } catch (error) {
    console.error(" Weather/Location Error:", error.message);
    throw new Error("Weather + Location fetch failed");
  }
};
