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
  const primaryColor = tenant?.primaryColor || "var(--accent)";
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
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 z-40 outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]"
        style={{ backgroundColor: primaryColor }}
        aria-label="Open Chatbot"
        aria-expanded={isOpen}
        aria-controls="chatbot-dialog"
      >
        <MessageSquareText size={24} className="text-white" aria-hidden="true" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div id="chatbot-dialog" role="dialog" aria-modal="true" aria-labelledby="chatbot-header" className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] flex flex-col bg-[var(--panel-bg)] border border-[var(--panel-border)] shadow-2xl z-50 rounded-xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[var(--panel-border)] bg-[var(--bg-dark)]">
            <div className="flex items-center gap-2">
              <MessageSquareText size={18} style={{ color: primaryColor }} aria-hidden="true" />
              <h3 id="chatbot-header" className="text-sm font-bold uppercase tracking-wider text-[var(--text-main)]">Project Archetypes Guide</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[var(--text-muted)] hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded p-1"
              aria-label="Close Chatbot"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" role="log" aria-live="polite" aria-atomic="false">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-lg p-3 text-sm shadow-sm overflow-x-auto`}
                  style={{
                    backgroundColor:
                      message.role === "user" ? primaryColor : "var(--bg-dark)",
                    color: message.role === "user" ? "#ffffff" : "var(--text-main)",
                    border: `1px solid ${message.role === "user" ? primaryColor : "var(--panel-border)"}`,
                  }}
                >
                  {message.role === "user" ? (
                    <div className="whitespace-pre-wrap">{message.content}</div>
                  ) : (
                    <div className="prose prose-invert prose-p:my-1 prose-pre:bg-[var(--panel-bg)] prose-pre:border prose-pre:border-[var(--panel-border)] max-w-none text-sm">
                      <Markdown>{message.content}</Markdown>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded p-3 text-sm bg-[var(--bg-dark)] border border-[var(--panel-border)] text-[var(--text-muted)] flex items-center gap-2" role="status" aria-live="polite">
                   <Loader2 size={14} className="animate-spin" style={{ color: primaryColor }} aria-hidden="true" />
                   <span className="sr-only">Bot is typing</span>Project Archetypes is typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-[var(--panel-border)] bg-[var(--bg-dark)]">
            <div className="flex items-center gap-2 relative">
              <label htmlFor="chat-input" className="sr-only">Type a message</label>
              <input
                id="chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for configuration help..."
                className="w-full bg-[var(--panel-bg)] border border-[var(--panel-border)] rounded-md pl-3 pr-10 py-2.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)] text-[var(--text-main)]"
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-white disabled:opacity-50 transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded focus-visible:outline-none"
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
