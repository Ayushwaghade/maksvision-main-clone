// This code is used to generate the embeddings of MaksVisionKB.pdf
import fs from "fs";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const embeddingModel = genAI.getGenerativeModel({ model: "text-embedding-004" });

const filePath = "./MaksVisionKB.pdf";   // 👈 put your PDF here
const outputPath = "./embeddings.json";   // 👈 output file

// --- Split text into chunks for embeddings ---
function chunkText(text, chunkSize = 200, overlap = 50) {
  const words = text.split(" ");
  const chunks = [];

  for (let i = 0; i < words.length; i += (chunkSize - overlap)) {
    chunks.push(words.slice(i, i + chunkSize).join(" "));
  }

  return chunks;
}


// --- Extract text from PDF using pdfjs-dist ---
async function extractText(filePath) {
  const data = new Uint8Array(fs.readFileSync(filePath));
  const pdf = await pdfjsLib.getDocument({ data }).promise;

  let text = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((item) => item.str).join(" ");
    text += strings + "\n";
  }
  return text;
}

// --- Main function ---
async function main() {
  try {
    if (!fs.existsSync(filePath)) {
      console.error("PDF not found:", filePath);
      return;
    }

    console.log("Reading PDF:", filePath);

    const text = await extractText(filePath);
    console.log("Extracted text length:", text.length);

    const chunks = chunkText(text, 200);
    console.log(`Split into ${chunks.length} chunks`);

    const embeddings = [];
    for (let i = 0; i < chunks.length; i++) {
      console.log(`Embedding chunk ${i + 1}/${chunks.length}`);
      const result = await embeddingModel.embedContent(chunks[i]);
      embeddings.push({
        id: i,
        text: chunks[i],
        embedding: result.embedding.values,
      });
    }

    fs.writeFileSync(outputPath, JSON.stringify(embeddings, null, 2));
    console.log(`Embeddings saved at ${outputPath}`);
  } catch (err) {
    console.error("Error:", err);
  }
}

main();
