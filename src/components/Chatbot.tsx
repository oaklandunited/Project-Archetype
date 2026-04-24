import React, { useState, useRef, useEffect } from "react";
import { MessageSquareText, X, Send, Loader2 } from "lucide-react";
import Markdown from "react-markdown";
import { useTenant } from "../contexts/TenantContext";

interface Message {
  id: string;
  role: "user" | "model";
  content: string;
}

export function Chatbot() {
  const { tenant } = useTenant();
  const primaryColor = tenant?.primaryColor || "#0f0";
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "model",
      content:
        "Hi! I'm Project Archetypes Bot. I can help you configure your AI agents and explain any of the settings to generate the exact `.cursorrules` or `.prompt.md` files you need. Ask me anything!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    const modelMessageId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      { id: modelMessageId, role: "model", content: "" },
    ]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let textBuffer = "";

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const dataStr = line.slice(6);
              if (dataStr === "[DONE]") {
                done = true;
                break;
              }
              try {
                const data = JSON.parse(dataStr);
                if (data.error) {
                  textBuffer += "\n**Error:** " + data.error;
                } else if (data.text) {
                  textBuffer += data.text;
                }
                
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === modelMessageId
                      ? { ...m, content: textBuffer }
                      : m
                  )
                );
              } catch (e) {
                // Ignore parse errors on partial chunks
              }
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === modelMessageId
            ? { ...m, content: "Sorry, I ran into an error connecting to the server." }
            : m
        )
      );
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 z-40 outline-none"
        style={{ backgroundColor: primaryColor }}
        aria-label="Open Chatbot"
      >
        <MessageSquareText size={24} className="text-black" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] flex flex-col bg-[#050505] border border-[#333] shadow-2xl z-50 rounded overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#222]" style={{ backgroundColor: "#111" }}>
            <div className="flex items-center gap-2">
              <MessageSquareText size={18} style={{ color: primaryColor }} />
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-white">Project Archetypes Guide</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#888] hover:text-white transition-colors outline-none"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded p-3 text-sm font-mono overflow-x-auto`}
                  style={{
                    backgroundColor:
                      message.role === "user" ? primaryColor + "20" : "#111",
                    color: message.role === "user" ? primaryColor : "#eee",
                    border: `1px solid ${message.role === "user" ? primaryColor + "40" : "#222"}`,
                  }}
                >
                  {message.role === "user" ? (
                    <div className="whitespace-pre-wrap">{message.content}</div>
                  ) : (
                    <div className="prose prose-invert prose-p:my-1 prose-pre:bg-[#000] prose-pre:border prose-pre:border-[#333] max-w-none text-xs">
                      <Markdown>{message.content}</Markdown>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded p-3 text-sm font-mono bg-[#111] border border-[#222] text-[#888] flex items-center gap-2">
                   <Loader2 size={14} className="animate-spin" style={{ color: primaryColor }} />
                   Project Archetypes is typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-[#222] bg-[#0a0a0a]">
            <div className="flex items-center gap-2 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for configuration help..."
                className="w-full bg-[#000] border border-[#333] pl-3 pr-10 py-2.5 text-xs text-white font-mono outline-none transition-colors"
                style={{ focusVisible: { borderColor: primaryColor } } as any}
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#888] hover:text-white disabled:opacity-50 transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
