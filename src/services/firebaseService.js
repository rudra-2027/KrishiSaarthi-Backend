import admin from "firebase-admin";
import dotenv from "dotenv";

dotenv.config();

// Initialize Firebase Admin (only once)
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    }),
  });
}

// Firestore reference
const db = admin.firestore();

/**
 * Verify Firebase Auth Token
 */
export const verifyFirebaseToken = async (token) => {
  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    return decodedToken;
  } catch (error) {
    console.error("Firebase token verification failed:", error.message);
    return null;
  }
};

/**
 * Save advice history for a user
 */
export const saveAdviceHistory = async (userId, data) => {
  try {
    const historyRef = db.collection("users").doc(userId).collection("adviceHistory");
    await historyRef.add({
      ...data,
      createdAt: new Date().toISOString(),
    });
    console.log(` Advice history saved for user: ${userId}`);
  } catch (error) {
    console.error(" Error saving advice history:", error.message);
    throw error;
  }
};


export const getAdviceHistory = async (userId, limit = 10) => {
  try {
    const historyRef = db
      .collection("users")
      .doc(userId)
      .collection("adviceHistory")
      .orderBy("createdAt", "desc")
      .limit(limit);

    const snapshot = await historyRef.get();
    if (snapshot.empty) return [];

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error(" Error fetching advice history:", error.message);
    throw error;
  }
};
