// components/GeminiData.js
"use client";
import { useState } from "react";

const GeminiData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState("");

  const fetchData = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error:", error);
      setData({ error: "Failed to fetch data" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gemini AI Chat</h2>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt here..."
          style={{
            width: "300px",
            padding: "8px",
            marginRight: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <button
          onClick={fetchData}
          disabled={loading}
          style={{
            padding: "8px 16px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Loading..." : "Send"}
        </button>
      </div>
      <div>
        {data ? (
          <div>
            {data.error ? (
              <div
                style={{
                  backgroundColor: "#ffebee",
                  color: "#c62828",
                  padding: "10px",
                  borderRadius: "4px",
                  marginBottom: "10px",
                }}
              >
                <strong>Error:</strong> {data.error}
                {data.details && (
                  <pre
                    style={{
                      marginTop: "5px",
                      fontSize: "12px",
                      backgroundColor: "#ffcdd2",
                      padding: "5px",
                      borderRadius: "2px",
                      overflow: "auto",
                      maxHeight: "200px",
                    }}
                  >
                    {JSON.stringify(data.details, null, 2)}
                  </pre>
                )}
              </div>
            ) : (
              <div>
                <div
                  style={{
                    backgroundColor: "#010101",
                    padding: "15px",
                    borderRadius: "4px",
                    marginBottom: "10px",
                    border: "1px solid #4caf50",
                  }}
                >
                  <strong>Gemini Response:</strong>
                  <div style={{ marginTop: "8px", lineHeight: "1.5" }}>
                    {data.response || "No response"}
                  </div>
                </div>
                <details style={{ marginTop: "10px" }}>
                  <summary style={{ cursor: "pointer", color: "#666" }}>
                    Show full API response
                  </summary>
                  <pre
                    style={{
                      backgroundColor: "#dddddd",
                      padding: "10px",
                      borderRadius: "4px",
                      whiteSpace: "pre-wrap",
                      maxHeight: "400px",
                      overflow: "auto",
                      fontSize: "12px",
                      marginTop: "5px",
                    }}
                  >
                    {JSON.stringify(data, null, 2)}
                  </pre>
                </details>
              </div>
            )}
          </div>
        ) : (
          <p>Enter a prompt and click Send to get a response from Gemini AI</p>
        )}
      </div>
    </div>
  );
};

export default GeminiData;
