import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

// Load env variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // parse JSON

// Test route
app.get("/", (req, res) => {
    res.send("API is running...");
});

// MongoDB Connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (error) {
        console.error("DB Error:", error.message);
        process.exit(1);
    }
};

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    await connectDB();
    console.log(`Server running on port ${PORT}`);
});