const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const axios = require("axios");
const fs = require("fs");
const FormData = require("form-data");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;
const ML_SERVER_URL = process.env.ML_SERVER_URL || "http://localhost:5000";
const ML_SERVER_PREDICT_ENDPOINT =
  process.env.ML_SERVER_PREDICT_ENDPOINT || "/predict";
const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads/";
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Initialize Gemini AI
const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

app.use(express.json());
app.use(
  cors({
    origin: CORS_ORIGIN,
    credentials: true,
  })
);

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    services: {
      gemini: !!GEMINI_API_KEY,
      mlServer: ML_SERVER_URL,
    },
  });
});

const upload = multer({ dest: UPLOAD_DIR });

app.post("/predict", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const imagePath = path.resolve(req.file.path);
    const formData = new FormData();
    formData.append("file", fs.createReadStream(imagePath));

    const response = await axios.post(
      `${ML_SERVER_URL}${ML_SERVER_PREDICT_ENDPOINT}`,
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    // Cleanup: Delete the uploaded file after processing
    fs.unlinkSync(imagePath);

    res.json(response.data);
  } catch (error) {
    console.error("Error processing image:", error.message);
    res.status(500).json({
      error: error.response ? error.response.data : "Internal Server Error",
    });
  }
});

app.post("/analysis", async (req, res) => {
  try {
    const { prediction, confidence, className } = req.body;

    if (!prediction || !className) {
      return res.status(400).json({
        error: "Missing required fields: prediction and className",
      });
    }

    if (!GEMINI_API_KEY) {
      return res.status(503).json({
        error:
          "Gemini API is not configured. Please add GEMINI_API_KEY to .env file",
      });
    }

    const prompt = `You are a medical AI assistant providing guidance based on lung cancer detection analysis results.

**Detection Result:**
- Classification: ${className}
- Confidence: ${confidence}%
- Prediction Category: ${prediction}

Based on this lung cancer detection result, provide a comprehensive analysis in the following structured format:

1. **Immediate Actions:**
   - What should the patient do immediately?
   - Urgency level and timeline for medical consultation
   - Important precautions to take

2. **Medical Consultation:**
   - Which type of doctors/specialists to consult (prioritized list)
   - What medical tests might be recommended
   - Questions to ask the doctor

3. **Initial Steps:**
   - Step-by-step initial action plan
   - Lifestyle modifications if needed
   - What to prepare for medical appointments

4. **Top World-Class Hospitals:**
   Provide a list of 10 world-renowned hospitals/cancer centers specializing in lung cancer treatment, including:
   - Hospital name
   - Location (City, Country)
   - Specialization highlights
   - Why they are recommended

5. **Additional Information:**
   - Support resources and helplines
   - Important considerations for the patient
   - Hope and positive outlook

**Important:** If the result shows "Normal" (lung_n), emphasize preventive care and regular check-ups. If it shows Adenocarcinoma (lung_aca) or Squamous Cell Carcinoma (lung_scc), provide urgent but compassionate guidance.

Please provide detailed, medically accurate, and compassionate information. Format the response clearly with headers and bullet points.`;

    // Set headers for streaming
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Use streamGenerateContent for streaming
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:streamGenerateContent?alt=sse`;

    const streamResponse = await axios.post(
      apiUrl,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        params: {
          key: GEMINI_API_KEY,
        },
        responseType: "stream",
      }
    );

    // Send metadata first
    res.write(
      `data: ${JSON.stringify({
        type: "metadata",
        metadata: {
          prediction,
          confidence,
          className,
          timestamp: new Date().toISOString(),
        },
      })}\n\n`
    );

    // Stream the response
    streamResponse.data.on("data", (chunk) => {
      const lines = chunk.toString().split("\n");
      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const data = line.slice(6);
          if (data.trim() && data !== "[DONE]") {
            try {
              const parsed = JSON.parse(data);
              const text =
                parsed.candidates?.[0]?.content?.parts?.[0]?.text || "";
              if (text) {
                res.write(
                  `data: ${JSON.stringify({ type: "content", text })}\n\n`
                );
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    });

    streamResponse.data.on("end", () => {
      res.write(`data: ${JSON.stringify({ type: "done" })}\n\n`);
      res.end();
    });

    streamResponse.data.on("error", (error) => {
      console.error("Stream error:", error);
      res.write(
        `data: ${JSON.stringify({ type: "error", error: error.message })}\n\n`
      );
      res.end();
    });
  } catch (error) {
    console.error("Error generating analysis:", error.message);
    res.status(500).json({
      error: "Failed to generate analysis",
      details: error.message,
    });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    geminiConfigured: !!GEMINI_API_KEY,
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log(`Gemini API configured: ${!!GEMINI_API_KEY}`);
});
