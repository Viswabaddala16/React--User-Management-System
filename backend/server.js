// Purpose: Boot the Express server, connect DB, mount routes.
import "dotenv/config";             // loads .env into process.env
import express from "express";      // HTTP server framework
import cors from "cors";            // enable cross-origin requests
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";

const app = express();

// Middleware to parse JSON bodies (req.body)
app.use(express.json());

// Allow frontend http://localhost:5173 to call backend
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// Health check (useful quick test)
app.get("/", (req, res) => res.send("API is running"));

// Mount /api/auth routes
app.use("/api/auth", authRoutes);

// Start server after DB connects
const PORT = process.env.PORT || 5001;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});
