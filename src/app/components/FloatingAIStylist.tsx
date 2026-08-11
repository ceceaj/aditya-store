"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "ai";
  text: string;
}

export default function FloatingAIStylist() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Hi! I'm your Aditya Campus Stylist. Need outfit recommendations for a presentation, a date, or daily classes?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userText = input.trim();
    // Add user message
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI delay
    setTimeout(() => {
      let aiResponse =
        "That sounds great! I'd suggest checking out our 'Essentials' category to complement your vibe today. We forge armor for the bold.";
      const lowerText = userText.toLowerCase();

      if (lowerText.includes("presentation") || lowerText.includes("skripsi")) {
        aiResponse =
          "For a sharp and bold presentation look, I highly recommend the 'Crimson Bomber Jacket' paired with our 'Smart Glasses'. You'll command the room!";
      } else if (lowerText.includes("date") || lowerText.includes("hangout")) {
        aiResponse =
          "For a clean aesthetic on a date, go with the 'Stealth Hoodie' and 'Minimalist Tee'. Don't forget the 'Thermal Tumbler' to look prepared!";
      }

      setMessages((prev) => [...prev, { role: "ai", text: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* ── Chat Window ────────────────────────────────────── */}
      <div
        className={`flex h-[400px] w-80 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white/95 shadow-2xl backdrop-blur-md transition-all duration-300 origin-bottom-right ${
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-gray-900 px-4 py-3 text-white">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-[#E60000]" />
            <span className="font-semibold">Aditya AI Stylist</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-full p-1 text-gray-300 transition-colors hover:bg-gray-800 hover:text-white"
            aria-label="Close chat"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Body (Messages) */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-end gap-2 ${
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${
                  msg.role === "user" ? "bg-gray-100 text-gray-600" : "bg-red-50 text-[#E60000]"
                }`}
              >
                {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                  msg.role === "user"
                    ? "bg-[#111827] text-white rounded-br-none"
                    : "bg-gray-100 text-gray-800 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-end gap-2">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-red-50 text-[#E60000]">
                <Bot size={14} />
              </div>
              <div className="flex max-w-[75%] items-center gap-1 rounded-2xl rounded-bl-none bg-gray-100 px-4 py-3">
                <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]"></div>
                <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]"></div>
                <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-100 bg-white p-3">
          <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 focus-within:border-gray-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#E60000]/20 transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask for advice..."
              className="flex-1 bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
              disabled={isTyping}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E60000] text-white transition-transform hover:bg-[#CC0000] hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
              aria-label="Send message"
            >
              <Send size={14} strokeWidth={2} className="-ml-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Floating Button ────────────────────────────────── */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex h-14 w-14 items-center justify-center rounded-full bg-[#E60000] text-white shadow-lg shadow-red-500/50 transition-transform duration-300 hover:scale-110 active:scale-95 ${
          isOpen ? "rotate-90 scale-0 opacity-0 pointer-events-none absolute" : "rotate-0 scale-100 opacity-100"
        }`}
        aria-label="Open AI Stylist"
      >
        <Sparkles size={24} strokeWidth={1.5} />
      </button>
    </div>
  );
}
