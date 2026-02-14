import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const FIREBASE_API_KEY = process.env.FIREBASE_WEB_API_KEY; 


export const signupUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const response = await axios.post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FIREBASE_API_KEY}`,
      {
        email,
        password,
        returnSecureToken: true,
      }
    );

    return res.json({
      message: "Signup successful",
      userId: response.data.localId,
      idToken: response.data.idToken, 
      refreshToken: response.data.refreshToken,
    });
  } catch (error) {
    return res.status(400).json({
      error: error.response?.data?.error?.message || error.message,
    });
  }
};

/**
 * Login existing user
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const response = await axios.post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`,
      {
        email,
        password,
        returnSecureToken: true,
      }
    );

    return res.json({
      message: "Login successful",
      userId: response.data.localId,
      idToken: response.data.idToken, //Bearer token
      refreshToken: response.data.refreshToken,
    });
  } catch (error) {
    return res.status(400).json({
      error: error.response?.data?.error?.message || error.message,
    });
  }
};
