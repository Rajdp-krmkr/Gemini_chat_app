// components/GeminiData.js
"use client";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const GeminiData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState("");

  // Function to detect and format code blocks
  const formatResponse = (response) => {
    if (!response) return [{ type: "text", content: "No response" }];

    // Check if response contains code blocks (```language or just ```)
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(response)) !== null) {
      // Add text before code block
      if (match.index > lastIndex) {
        const textContent = response.slice(lastIndex, match.index).trim();
        if (textContent) {
          parts.push({
            type: "text",
            content: textContent,
          });
        }
      }

      // Add code block
      parts.push({
        type: "code",
        language: match[1] || "text",
        content: match[2].trim(),
      });

      lastIndex = match.index + match[0].length;
    }

    // Add remaining text
    if (lastIndex < response.length) {
      const remainingContent = response.slice(lastIndex).trim();
      if (remainingContent) {
        parts.push({
          type: "text",
          content: remainingContent,
        });
      }
    }

    // If no code blocks found, return as single text part
    if (parts.length === 0) {
      parts.push({
        type: "text",
        content: response,
      });
    }

    return parts;
  };

  const fetchData = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt");
      return;
    }

    // Use the prompt directly without hardcoded instructions
    const modifiedPrompt = prompt;

    setLoading(true);
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: modifiedPrompt }),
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
    <div className=" relative lg:min-w-[500px]">
      <h2
        style={{
          color: "#333",
          marginBottom: "30px",
          textAlign: "center",
        }}
        className="mt-3 text-white text-3xl"
      >
        🤖 Gemini AI Chat
      </h2>

      <div style={{ minHeight: "200px" }}>
        {data ? (
          <div>
            {data.error ? (
              <div
                style={{
                  backgroundColor: "#fff5f5",
                  color: "#c53030",
                  padding: "20px",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  border: "1px solid #fed7d7",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <strong>❌ Error:</strong> {data.error}
                {data.details && (
                  <details style={{ marginTop: "10px" }}>
                    <summary style={{ cursor: "pointer", fontWeight: "bold" }}>
                      Show error details
                    </summary>
                    <pre
                      style={{
                        marginTop: "10px",
                        fontSize: "12px",
                        backgroundColor: "#fed7d7",
                        padding: "10px",
                        borderRadius: "6px",
                        overflow: "auto",
                        maxHeight: "200px",
                      }}
                    >
                      {JSON.stringify(data.details, null, 2)}
                    </pre>
                  </details>
                )}
              </div>
            ) : (
              <div>
                <div
                  style={{
                    backgroundColor: "#1a1a1a",
                    padding: "20px",
                    borderRadius: "12px",
                    marginBottom: "20px",
                    border: "1px solid #4caf50",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  }}
                >
                  <div
                    style={{
                      color: "#4caf50",
                      fontWeight: "bold",
                      marginBottom: "15px",
                      fontSize: "16px",
                    }}
                  >
                    🤖 Gemini:
                  </div>
                  <div style={{ marginTop: "8px" }}>
                    {formatResponse(data.response).map((part, index) => (
                      <div key={index} style={{ marginBottom: "10px" }}>
                        {part.type === "code" ? (
                          <SyntaxHighlighter
                            language={part.language}
                            style={vscDarkPlus}
                            customStyle={{
                              margin: "10px 0",
                              borderRadius: "8px",
                              fontSize: "14px",
                              boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                            }}
                          >
                            {part.content}
                          </SyntaxHighlighter>
                        ) : (
                          <div
                            style={{
                              whiteSpace: "pre-wrap",
                              wordBreak: "break-word",
                              fontFamily: "inherit",
                              color: "#e0e0e0",
                              lineHeight: "1.6",
                              fontSize: "15px",
                            }}
                          >
                            {part.content}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <details style={{ marginTop: "15px" }}>
                  <summary
                    style={{
                      cursor: "pointer",
                      color: "#888",
                      fontSize: "14px",
                      padding: "5px 0",
                    }}
                  >
                    🔍 Show full API response
                  </summary>
                  <pre
                    style={{
                      backgroundColor: "#f5f5f5",
                      color: "#333",
                      padding: "15px",
                      borderRadius: "8px",
                      whiteSpace: "pre-wrap",
                      maxHeight: "400px",
                      overflow: "auto",
                      fontSize: "12px",
                      marginTop: "10px",
                      border: "1px solid #ddd",
                    }}
                  >
                    {JSON.stringify(data, null, 2)}
                  </pre>
                </details>
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "40px 20px",
              color: "#666",
              backgroundColor: "#f9f9f9",
              borderRadius: "12px",
              border: "2px dashed #ddd",
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "20px" }}>💬</div>
            <p style={{ fontSize: "18px", margin: "0" }}>
              Enter a prompt and click Send to start chatting with Gemini AI
            </p>
            <p style={{ fontSize: "14px", color: "#999", marginTop: "10px" }}>
              Try asking: "Write a Python function to calculate factorial" or
              "Explain quantum computing"
            </p>
          </div>
        )}
      </div>

      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
        className="absolute w-full bottom-3 flex "
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask me anything..."
          style={{
            flex: "1",
            minWidth: "300px",
            padding: "12px",
            border: "2px solid #e0e0e0",
            borderRadius: "8px",
            fontSize: "16px",
            outline: "none",
            transition: "border-color 0.2s",
          }}
          className="flex-1"
          onFocus={(e) => (e.target.style.borderColor = "#007bff")}
          onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
          onKeyPress={(e) => e.key === "Enter" && fetchData()}
        />
        <button
          onClick={fetchData}
          disabled={loading}
          style={{
            padding: "12px 24px",
            backgroundColor: loading ? "#ccc" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "16px",
            fontWeight: "500",
            transition: "background-color 0.2s",
            minWidth: "100px",
          }}
          onMouseOver={(e) =>
            !loading && (e.target.style.backgroundColor = "#0056b3")
          }
          onMouseOut={(e) =>
            !loading && (e.target.style.backgroundColor = "#007bff")
          }
        >
          {loading ? "⏳ Loading..." : "🚀 Send"}
        </button>
      </div>
    </div>
  );
};

export default GeminiData;
