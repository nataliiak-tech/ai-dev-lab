import { useState, useRef, useEffect } from "react";
import ChatHeader from "../components/chat/ChatHeader";
import BottomNav from "../components/BottomNav";
import MessageBubble from "../components/chat/MessageBubble";
import TypingIndicator from "../components/chat/TypingIndicator";
import ChatInput from "../components/chat/ChatInput";
import QuickChips from "../components/chat/QuickChips";
import { ChatMessage } from "../types/chat";

function now() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// TEMPORARY: replace with a real call to your AI backend later.
// Randomly fails ~15% of the time so the error/retry flow is testable now.
function fakeAskAi(userText: string): Promise<{ text: string; suggestions?: ChatMessage["suggestions"] }> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.15) {
                reject(new Error("network"));
                return;
            }
            if (/edinburgh|antwerp|weekend|getaway/i.test(userText)) {
                resolve({
                    text: "That sounds like a wonderful plan! Based on your preference for history and food, I have two top recommendations:",
                    suggestions: [
                        { icon: "castle", title: "Edinburgh, Scotland", subtitle: "The Old Town charm vs. Leith's culinary revolution." },
                        { icon: "architecture", title: "Antwerp, Belgium", subtitle: "Medieval squares paired with world-class chocolate and fashion." },
                    ],
                });
                return;
            }
            resolve({ text: "That's a great question! Let me check the latest availability for your preferred dates..." });
        }, 1200);
    });
}

export default function AiChat() {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: "welcome", sender: "ai", text: "Where can I help you go today?", time: "10:42 AM" },
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const [pendingText, setPendingText] = useState<string | null>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }, [messages, isTyping]);

    const requestAiReply = async (userText: string) => {
        setIsTyping(true);
        setPendingText(userText);
        try {
            const reply = await fakeAskAi(userText);
            setMessages((prev) => [
                ...prev.filter((m) => m.sender !== "error"),
                { id: crypto.randomUUID(), sender: "ai", text: reply.text, time: now(), suggestions: reply.suggestions },
            ]);
            setPendingText(null);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    sender: "error",
                    text: "Something went wrong and I couldn't generate a reply. Please try again.",
                    time: now(),
                },
            ]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleSend = (text: string) => {
        setMessages((prev) => [...prev, { id: crypto.randomUUID(), sender: "user", text, time: now() }]);
        requestAiReply(text);
    };

    const handleRetry = () => {
        if (!pendingText) return;
        setMessages((prev) => prev.filter((m) => m.sender !== "error"));
        requestAiReply(pendingText);
    };

    return (
        <div className="bg-surface text-on-surface h-screen flex flex-col overflow-hidden">
            <ChatHeader />

            <main ref={scrollRef} className="flex-1 mt-16 pb-24 overflow-y-auto no-scrollbar">
                <div className="max-w-3xl mx-auto px-4 md:px-6 py-8 flex flex-col gap-6">
                    <div className="flex justify-center">
                        <span className="px-4 py-1 bg-surface-container text-on-surface-variant text-sm rounded-full">Today</span>
                    </div>

                    {messages.map((m) => (
                        <MessageBubble key={m.id} message={m} onRetry={handleRetry} />
                    ))}

                    {isTyping && <TypingIndicator />}
                </div>
            </main>

            <div className="fixed bottom-16 left-0 w-full z-50 bg-surface/90 backdrop-blur-md border-t border-outline-variant/30">
                <div className="max-w-3xl mx-auto px-4 md:px-6 py-4">
                    <ChatInput onSend={handleSend} disabled={isTyping} />
                    <QuickChips onSelect={handleSend} disabled={isTyping} />
                </div>
            </div>

            <BottomNav />
        </div>
    );
}