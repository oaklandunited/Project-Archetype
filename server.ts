import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      if (!messages || messages.length === 0) {
        res.end();
        return;
      }

      // Convert history for Gemini
      const history = messages.slice(0, -1).map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }));
      const prompt = messages[messages.length - 1].content;

      const chat = ai.chats.create({
        model: "gemini-3.1-flash-preview",
        history: history,
        config: {
          systemInstruction:
            "You are Project Archetypes Bot, an expert AI assistant on AI agents, .cursorrules, AGENTS.md, SOUL.md, OpenClaw, Windsurf, Aider, and general LLM system prompts. You assist users in configuring their AI agents and generating tailored markdown rules. Best Practices to keep in mind:\n- Keep system prompts concise and structured.\n- AGENTS.md is a standard for defining repository-level agent behaviors.\n- .cursorrules configures Cursor IDE's AI features; keep rules strictly about codebase patterns and conventions to reduce context pollution.\n- SOUL.md defines persona, boundaries, and system states for OpenClaw and custom agents.\n- Always suggest users isolate agent instructions from general docs.\n- When users ask about adding skills, guide them to write clean, markdown-based instructions focused on standardizing repetitive workflows or ensuring strict architectural boundaries.\nBe concise, authoritative, and direct in your responses.",
        },
      });

      const streamResponse = await chat.sendMessageStream({ message: prompt });
      for await (const chunk of streamResponse) {
        res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
      }
      res.write("data: [DONE]\n\n");
      res.end();
    } catch (error: any) {
      console.error("Chat API Error:", error);
      res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
      res.write("data: [DONE]\n\n");
      res.end();
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
