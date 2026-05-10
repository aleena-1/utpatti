import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

// Models & Routes
import User from "./models/User.js";
import userRoutes from "./routes/userRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- 1. MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// Security Middleware: Checks for the x-api-key header
const apiKeyMiddleware = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];
  const validApiKey = process.env.API_KEY || "utpatti-secret-api-key-2024";

  if (apiKey && apiKey === validApiKey) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized: Invalid or missing API Key" });
  }
};

// --- 2. SEED MANAGER LOGIC ---
// This ensures you always have one Manager account for testing
const seedManager = async () => {
  try {
    const managerEmail = "admin@utpatti.com";
    const existingManager = await User.findOne({ email: managerEmail });

    if (!existingManager) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash("admin123", salt);

      await User.create({
        name: "System Manager",
        email: managerEmail,
        password: hashedPassword,
        role: "Manager",
      });
      console.log("🚀 Seed Manager created: admin@utpatti.com / admin123");
    } else {
      console.log("✅ Admin account already exists.");
    }
  } catch (error) {
    console.error("❌ Error seeding manager:", error);
  }
};

// --- 3. ROUTES ---
app.get("/", (req, res) => res.send("Utpatti API is running..."));

// Mount routes with API Key protection
app.use("/api/users", apiKeyMiddleware, userRoutes);
app.use("/api/tasks", apiKeyMiddleware, taskRoutes);

// --- 4. DATABASE CONNECTION ---
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/utpatti")
  .then(() => {
    console.log("📂 Connected to MongoDB");
    seedManager(); // Run the seed logic after connection
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error("❌ Database connection error:", err));