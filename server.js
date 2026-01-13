require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        const model = genAI.getGenerativeModel({
            model: "gemini-3-pro-preview",
        });

        const result = await model.generateContent(userMessage);

        res.json({
            reply: result.response.text()
        });        
    } catch (err) {
        res.status(500).json({ error: err.message});
    }
});

app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});