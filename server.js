import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js"; 
import categoryRoutes from "./routes/categoryRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import wishRoutes from "./routes/wishRoute.js";
import orderRoutes from "./routes/orderRoutes.js";
dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes); 
app.use("/api/categories", categoryRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/wish", wishRoutes);
app.use("/api/order", orderRoutes);
mongoose
  .connect(
    "mongodb+srv://kamranali8329:OqXZ9REpZCHoIW6o@cluster0.4fxngpx.mongodb.net/",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
