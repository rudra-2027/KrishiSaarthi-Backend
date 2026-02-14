// import axios from "axios";
// import fs from "fs";

// // Correct HF Space API endpoint (check the "Use via API" tab in your Space!)
// const HF_MODEL_URL = "https://shokyocoder-krishi.hf.space/api/predict/";

// export const getCropDiagnosis = async (filePath) => {
//   try {
//     // Read image and convert to base64
//     const imageBuffer = fs.readFileSync(filePath);
//     const base64Image = imageBuffer.toString("base64");

//     // Send to Hugging Face Space in JSON format
//     const response = await axios.post(HF_MODEL_URL, {
//       data: [`data:image/jpeg;base64,${base64Image}`],
//     });

//     return response.data;
//   } catch (error) {
//     console.error(" Error in getCropDiagnosis:", error.response?.data || error.message);
//     throw new Error("Failed to get crop diagnosis");
//   }
// };
import axios from "axios";
import FormData from "form-data";
import fs from "fs";

export const getCropDiagnosis = async (filePath) => {
  try {
  
    console.log(filePath);

    const imagePath = filePath; 
    const formData = new FormData();
    formData.append("file", fs.createReadStream(imagePath));

    const response = await axios.post(
      "https://shokyocoder-krishi.hf.space/predict", 
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
      }
    );

    console.log("Response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error uploading image:", error.message);
  }
};


