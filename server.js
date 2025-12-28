import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import methodOverride from "method-override";
import { connectDB } from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js"; // ✅ correct path & name

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");

// Routes
app.use("/", todoRoutes);

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
