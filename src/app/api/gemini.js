// pages/api/gemini.js
import axios from "axios";

export default async function handler(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;

  try {
    const response = await axios.get(
      "https://api.gemini.com/v1/some_endpoint",
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Error fetching data from Gemini API" });
  }
}
