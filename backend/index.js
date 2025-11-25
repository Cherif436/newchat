import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"
import cookieParser from "cookie-parser"
import userRoutes from "./routes/user.routes.js"
import messagesRoutes from "./routes/message.routes.js"
import { app, server } from "./lib/socket.js"

dotenv.config()

const PORT = process.env.PORT || 5000

//const app = express();

// connection DB
connectDB()

// middlewares
app.use(express.json({ limit: "10mb" }))
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))
app.use(cookieParser())

// API endpoints
app.use("/api/users", userRoutes);
app.use("/api/messages", messagesRoutes);

server.listen(PORT, () => {
  console.log(`server is running on PORT ${PORT}`);
})