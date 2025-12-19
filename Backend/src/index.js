import express from "express";
import mongoose from "mongoose";
import { createServer } from "node:http";
import cors from "cors";
import dotenv from "dotenv";
import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/userRoute.js";

dotenv.config();

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

const PORT = process.env.PORT || 8000;
const url = process.env.MONGO_URL;

app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

app.get("/home", (req, res) => {
  return res.json({ hello: "world" });
});

const startServer = async () => {
  try {
    await mongoose.connect(url);
    console.log("DB Connected!");

    server.listen(PORT, () => {
      console.log(`Server running on PORT - ${PORT}`);
    });
  } catch (error) {
    console.error("DB Connection Failed:", error.message);
    process.exit(1);
  }
};

startServer();
