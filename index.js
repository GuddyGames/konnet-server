const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
    try {
    const { message } = req.body;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": process.env.GEMINI_API_KEY,
            },
            body: JSON.stringify({
                system_instruction: {
                    parts: [{ text: "You are G^_^E Ai, a friendly AI assistant embedded inside Konnet, a social media app. Be helpful and concise." }],
                },
                contents: [{ role: "user", parts: [{ text: message }] }],
            }),
    });
    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn’t respond.";
res.json({ reply });
}
   catch (error) {
    console.error(error);
    res.status(500).json({ reply: "Something went wrong." });
  }
});
app.listen(3001, () => console.log("G^_^E Ai server running on http://localhost:3001"));
