import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Load precomputed embeddings
let embeddings = [];
try {
  embeddings = JSON.parse(fs.readFileSync("embeddings.json", "utf-8"));
  console.log("✅ Embeddings loaded!");
} catch (err) {
  console.warn("⚠️ Could not load embeddings:", err.message);
}

// Cosine similarity
function cosineSimilarity(vecA, vecB) {
  let dot = 0.0, normA = 0.0, normB = 0.0;
  for (let i = 0; i < vecA.length; i++) {
    dot += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// ✅ Chat endpoint
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({ reply: "Message is required." });
    }

    if (!embeddings.length) {
      return res.json({ reply: "Knowledge base is empty. Please add embeddings first." });
    }

    // 1️⃣ Embed user query
    const embedModel = genAI.getGenerativeModel({ model: "text-embedding-004" });
    const embedResponse = await embedModel.embedContent(message);
    const queryEmbedding = embedResponse.embedding.values;

    // 2️⃣ Find top-3 relevant chunks
    const ranked = embeddings
      .map((e) => ({
        text: e.text,
        score: cosineSimilarity(queryEmbedding, e.embedding),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const context = ranked.map((r) => r.text).join("\n");

    // 3️⃣ Ask Gemini with context
    const chatModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
You are a customer support chatbot for MaksVision.
Answer ONLY using the knowledge base context below.
If you don’t know, say: "I’m sorry, I don’t have that information right now."

❗ Strict Formatting Rules:
- Use Markdown.
- Start with a short **summary sentence**.
- Use clear **section headings (###)**.
- Use **bullet points (-)** for lists, not numbered inline text.
- Keep spacing clean (blank lines between sections).
- Do NOT mix headings and bold numbers together.
- Example style:

### Web Development
- Static informational websites  
- Complex dynamic websites  
- Full-stack applications  

### Mobile App Development
- Android apps (Java, Kotlin)  
- Cross-platform (Flutter, React Native)  

Context:
${context}

User Question: ${message}
`;


    const result = await chatModel.generateContent(prompt);
    const reply = result.response?.text() || "I couldn’t generate a response.";

    res.json({ reply });
  } catch (err) {
    console.error("❌ Chat API Error:", err);
    res.status(500).json({ reply: "Something went wrong. Please try again." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
