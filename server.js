import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";
import db from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5500;

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api", productRoutes);

app.get("/", (req, res) => {
  res.send("<h1>This is the default route</h1>");
});

db(); 

app.listen(PORT, () => {
  console.log(`Server is started on port ${PORT}`);
});
