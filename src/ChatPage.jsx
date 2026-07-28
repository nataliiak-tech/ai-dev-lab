"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { SiteHeader, SubpageNavigation } from "./SiteHeader";

const starterMessage = {
  id: 1,
  role: "assistant",
  text: "Hi Nataliia! I’m Alex, your travel guide. Tell me where you’re thinking of going, or choose one of the ideas below.",
};

const quickIdeas = [
  { title: "A weekend in Edinburgh", prompt: "Plan a cultural weekend in Edinburgh" },
  { title: "Food and design in Antwerp", prompt: "Suggest a food and design trip to Antwerp" },
  { title: "Somewhere warm under €900", prompt: "Find a warm trip under €900" },
];

function createReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes("edinburgh")) {
    return "Edinburgh is perfect for a compact cultural trip. I’d spend day one around the Old Town and castle, then explore Stockbridge and the National Galleries on day two. Want me to build a budget and hotel shortlist?";
  }
  if (lower.includes("antwerp")) {
    return "For Antwerp, combine the historic centre with the fashion district, MAS museum and a relaxed dinner around ’t Zuid. Two nights is enough for a first visit. Shall I make it more food-focused or design-focused?";
  }
  if (lower.includes("€900") || lower.includes("900") || lower.includes("warm")) {
    return "For a warm trip under €900, I’d start with Valencia, Palermo or Malta. The best choice depends on your dates and departure airport. Share those and I’ll narrow it down.";
  }
  return "That sounds like a good starting point. Tell me your dates, departure city, approximate budget and whether you prefer culture, nature or relaxation, and I’ll turn it into a practical plan.";
}

export default function ChatPage() {
  const [messages, setMessages] = useState([starterMessage]);
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function sendMessage(text = message) {
    const clean = text.trim();
    if (!clean || isTyping) return;
    const userMessage = { id: Date.now(), role: "user", text: clean };
    setMessages((current) => [...current, userMessage]);
    setMessage("");
    setIsTyping(true);
    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: Date.now() + 1, role: "assistant", text: createReply(clean) },
      ]);
      setIsTyping(false);
    }, 850);
  }

  function submit(event) {
    event.preventDefault();
    sendMessage();
  }

  return (
    <div className="subpage chat-page">
      <SiteHeader title="Alex · AI guide" />
      <main className="chat-main">
        <section className="chat-intro">
          <span className="assistant-icon"><Icon name="sparkles" size={24} /></span>
          <div>
            <p className="eyebrow">Your personal travel guide</p>
            <h1>Let’s plan a trip you’ll love</h1>
          </div>
        </section>

        <div className="message-list" aria-live="polite">
          {messages.map((item) => (
            <div className={`message-row ${item.role}`} key={item.id}>
              {item.role === "assistant" && <span className="message-avatar">A</span>}
              <div className="message-bubble">{item.text}</div>
            </div>
          ))}
          {messages.length === 1 && (
            <div className="quick-ideas" aria-label="Suggested questions">
              {quickIdeas.map((idea) => (
                <button key={idea.title} onClick={() => sendMessage(idea.prompt)} type="button">
                  <Icon name="arrow" size={18} />
                  <span>{idea.title}</span>
                </button>
              ))}
            </div>
          )}
          {isTyping && (
            <div className="message-row assistant">
              <span className="message-avatar">A</span>
              <div className="typing-indicator" aria-label="Alex is typing">
                <i /><i /><i />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </main>

      <form className="chat-composer" onSubmit={submit}>
        <div className="chat-composer-inner">
          <label className="sr-only" htmlFor="chat-message">Message Alex</label>
          <textarea
            disabled={isTyping}
            id="chat-message"
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                sendMessage();
              }
            }}
            placeholder={isTyping ? "Alex is preparing a suggestion…" : "Ask about a destination, budget or itinerary"}
            rows="1"
            value={message}
          />
          <button aria-label="Send message" disabled={!message.trim() || isTyping} type="submit">
            <Icon name="send" size={20} />
          </button>
        </div>
        <p>AI suggestions can be inaccurate. Check important travel details.</p>
      </form>
      <SubpageNavigation active="chat" />
    </div>
  );
}
