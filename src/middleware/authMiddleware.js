// import { verifyFirebaseToken } from "../services/firebaseService.js";

// export const authMiddleware = async (req, res, next) => {
//   console.log(req.body);
//   console.log(req.body.token);

//   try {
//     const token = req.body.token || (req.headers.authorization && req.headers.authorization.split(" ")[1]);

//     if (!token) {
//       return res.status(401).json({ error: "No token provided" });
//     }

//     const userData = await verifyFirebaseToken(token);

//     if (!userData) {
//       return res.status(401).json({ error: "Unauthorized" });
//     }


//     req.user = userData;
//     next();
//   } catch (error) {
//     console.error(" Auth Middleware Error:", error.message);
//     return res.status(401).json({ error: "Invalid or expired token" });
//   }
// };
import { verifyFirebaseToken } from "../services/firebaseService.js";

export const authMiddleware = async (req, res, next) => {
  try {
    let token;

   
    if (req.headers.authorization) {
      const parts = req.headers.authorization.split(" ");
      if (parts.length === 2 && parts[0] === "Bearer") {
        token = parts[1];
      } else {
    
        token = req.headers.authorization;
      }
    }

    
    if (req.body && req.body.token) {
      token = req.body.token;
    }

    if (!token && req.query && req.query.token) {
      token = req.query.token;
    }

    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    const userData = await verifyFirebaseToken(token);

    if (!userData) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    req.user = userData;
    next();
  } catch (error) {
    console.error(" Auth Middleware Error:", error.message);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};