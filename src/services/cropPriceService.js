import axios from "axios";

export const getCropPrices = async (city) => {
  try {
    
    const url = `https://api.example.com/crop-prices?city=${city}`;

    const data = {
      city,
      prices: [
        { crop: "Wheat", price: 2200, unit: "₹/quintal" },
        { crop: "Rice", price: 2800, unit: "₹/quintal" },
        { crop: "Maize", price: 1800, unit: "₹/quintal" }
      ]
    };

    return data;

    // const { data } = await axios.get(url);
    // return data;

  } catch (error) {
    console.error(" Crop Price Error:", error.message);
    return { city, prices: [] };
  }
};
