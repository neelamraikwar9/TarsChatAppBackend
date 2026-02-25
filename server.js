const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const dotenv = require("dotenv");
const authRoutes = require("./routes/auth")
const { Server } = require("socket.io");
const Messages = require("./models/messageModel");
const Users = require("./models/userModel");
const { initializeDB } = require("./database/db");

dotenv.config();
const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    // origin: "http://localhost:3000",
    origin: "*",
  },
});


app.use(cors());
app.use(express.json());

initializeDB(); 

app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));






