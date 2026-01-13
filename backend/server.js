import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import fs from "fs";
import pdf from "pdf-parse";
import OpenAI from "openai";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    let resumeText = req.body.resumeText || "";

    if (req.file) {
      const buffer = fs.readFileSync(req.file.path);
      const pdfData = await pdf(buffer);
      resumeText = pdfData.text;
      fs.unlinkSync(req.file.path);
    }

    const prompt = `
Analyze this resume for a Fresher Frontend Developer.

Return STRICT JSON:
{
  "skillMatchScore": number,
  "strengths": [],
  "weakAreas": [],
  "grammarFeedback": [],
  "atsTips": [],
  "improvementSuggestions": []
}

Resume:
${resumeText}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3
    });

    res.json(JSON.parse(response.choices[0].message.content));
  } catch (error) {
    res.status(500).json({ error: "Resume analysis failed" });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));
