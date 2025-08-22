// pages/api/gemini.js
import axios from "axios";

export default async function handler(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res
      .status(500)
      .json({ error: "GEMINI_API_KEY is not set in environment variables" });
  }

  // Get the prompt from the request body
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  const genaiModel = ["gemini-2.5-pro", "gemini-1.5-flash"];

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/${genaiModel[1]}:generateContent?key=${apiKey}`,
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
      }
    );
    console.log("Gemini API Response:", response);

    res.status(200).json({
      success: true,
      response:
        response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response generated",
      fullResponse: response.data,
    });
  } catch (error) {
    console.error("Gemini API Error:", error.response?.data || error.message);
    res.status(500).json({
      error: "Error fetching data from Gemini API",
      details: error.response?.data || error.message,
    });
  }
}
