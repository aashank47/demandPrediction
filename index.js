import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Demand Prediction API Running");
});

app.get("/api/predict-demand", (req, res) => {
  res.json({
    product: "iPhone 13",
    predictedDemand: 420
  });
});

app.get("/api/recommend-products", (req, res) => {
  res.json([
    "Samsung Galaxy S23",
    "OnePlus 11",
    "Google Pixel 7"
  ]);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});