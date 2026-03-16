import { useState } from "react";

export const useAI = () => {
  const [isReviewing, setIsReviewing] = useState(false);
  const [isFixing, setIsFixing] = useState(false);
  const [reviewResult, setReviewResult] = useState(null);
  const [fixedCode, setFixedCode] = useState(null);

  const API_KEY = import.meta.env.VITE_AI_API_KEY;
  const BASE_URL = import.meta.env.VITE_AI_BASE_URL || "https://api.openai.com/v1";
  const MODEL = import.meta.env.VITE_AI_MODEL || "llama-3.3-70b-versatile";

  const cleanJSON = (text) => {
    try {
      console.log("AI Raw Text:", text);

      // Attempt to extract JSON from markdown code blocks first
      const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      const targetText = codeBlockMatch ? codeBlockMatch[1] : text;

      // Find the first { and last }
      const firstBrace = targetText.indexOf('{');
      const lastBrace = targetText.lastIndexOf('}');

      if (firstBrace === -1 || lastBrace === -1) {
        throw new Error("No JSON object found in response");
      }

      const jsonStr = targetText.substring(firstBrace, lastBrace + 1);

      // Resilient parsing: If it fails, try to handle common unescaped newline issues
      try {
        return JSON.parse(jsonStr);
      } catch (e) {
        // Very basic attempt to fix unescaped newlines within property values
        // This is a last resort and might not work for complex cases
        const fixedStr = jsonStr.replace(/: "(.*?)"/gs, (match, p1) => {
          return ': "' + p1.replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/"/g, '\\"') + '"';
        });
        return JSON.parse(fixedStr);
      }
    } catch (e) {
      console.error("JSON Parsing Error:", e, "Original text:", text);
      throw new Error("Failed to parse AI response as JSON. Check the console for the raw response.");
    }
  };

  const callAI = async (prompt, systemPrompt) => {
    try {
      if (!API_KEY || API_KEY.includes("PASTE_YOUR_REAL_KEY")) {
        throw new Error("Missing API Key. Please add your Groq API key to .env");
      }

      const response = await fetch(`${BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt },
          ],
          temperature: 0.1,
          // Groq supports JSON mode for some models
          response_format: { type: "json_object" }
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error("AI API Error:", error);
      throw error;
    }
  };

  const reviewCode = async (code, language) => {
    if (!code || code.trim().length < 2) return;
    setIsReviewing(true);
    setReviewResult(null);
    try {
      const systemPrompt = `You are an expert code reviewer. You MUST return ONLY a JSON object with this structure:
      {
        "rating": "A-F",
        "summary": "Overall summary",
        "categories": [
          {"name": "Performance", "score": 0-100},
          {"name": "Security", "score": 0-100},
          {"name": "Code Quality", "score": 0-100},
          {"name": "Best Practices", "score": 0-100}
        ],
        "suggestions": [
          {"line": 1, "type": "warning|info|error", "message": "msg"}
        ],
        "testCoverage": "Note"
      }`;

      const prompt = `Review this ${language} code:\n\n${code}`;
      const resultText = await callAI(prompt, systemPrompt);
      const resultJson = cleanJSON(resultText);
      setReviewResult(resultJson);
    } catch (error) {
      console.error("Review Error:", error);
      alert(`Review failed: ${error.message}`);
    } finally {
      setIsReviewing(false);
    }
  };

  const fixCode = async (code, language) => {
    if (!code) return;
    setIsFixing(true);
    try {
      const systemPrompt = `You are an expert developer. You MUST return ONLY a JSON object with a single key "fixedCode" containing the fully optimized version of the provided code. 
      IMPORTANT: Escape all newlines as \\n and double quotes as \\" within the JSON string.
      Structure: {"fixedCode": "your_escaped_code_here"}`;

      const prompt = `Fix and optimize this ${language} code:\n\n${code}`;
      const resultText = await callAI(prompt, systemPrompt);
      const resultJson = cleanJSON(resultText);
      setFixedCode(resultJson.fixedCode);
    } catch (error) {
      console.error("Fix Error:", error);
      alert(`Fix failed: ${error.message}`);
    } finally {
      setIsFixing(false);
    }
  };

  return {
    reviewCode,
    reviewResult,
    isReviewing,
    fixCode,
    fixedCode,
    isFixing,
    setFixedCode,
    setReviewResult,
    modelName: MODEL
  };
};