import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ✅ Check if user is authenticated
export const checkAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]; // "Bearer TOKEN"

    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Save user in req.user
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token", error });
  }
};

// ✅ Check Admin
export const checkAdmin = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    // ✅ yahan await zaroori hai
    const user = await User.findById(req.user.id);

    console.log("Decoded user =>", req.user);
    console.log("DB user =>", user);

    if (user && user.role === "admin") {
      next();
    } else {
      return res.status(403).json({ message: "You are not an admin" });
    }
  } catch (error) {
    res.status(401).json({ message: "Invalid token", error });
  }
};
