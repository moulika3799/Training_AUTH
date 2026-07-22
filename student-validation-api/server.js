require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const studentRoutes = require("./routes/student.routes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/students", studentRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/college_db")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("Database connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`${process.env.APP_NAME || "App"} Running on Port ${PORT}`);
});
