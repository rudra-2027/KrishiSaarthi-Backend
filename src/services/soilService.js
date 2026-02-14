import axios from "axios";

export const getSoilData = async (lat, lon) => {
  try {
    const url = `https://rest.isric.org/soilgrids/v2.0/properties/query?lon=${lon}&lat=${lat}&property=phh2o&property=ocd&property=sand&property=silt&property=clay`;


    const res = await axios.get(url);

    const properties = res.data?.properties || {};

    const getTopsoilValue = (prop) => {
      if (!properties[prop]?.layers?.length) return null;
      const layer =
        properties[prop].layers.find((l) => l.depth_range === "0-5cm") ||
        properties[prop].layers.find((l) => l.depth_range === "0-30cm") ||
        properties[prop].layers[0];
      return layer?.values?.mean ?? null;
    };

    return {
      ph: getTopsoilValue("phh2o"),          // soil pH
      organicCarbon: getTopsoilValue("ocd"), // organic carbon (g/kg)
      sand: getTopsoilValue("sand"),         // sand percentage
      silt: getTopsoilValue("silt"),         // silt percentage
      clay: getTopsoilValue("clay"),         // clay percentage
    };
  } catch (error) {
    console.error("Soil API Error:", error.response?.data || error.message);
    throw new Error("Failed to fetch soil data");
  }
};
