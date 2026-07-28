export default function TypingIndicator() {
    return (
        <div className="flex items-center gap-1 ml-11" role="status" aria-label="Alex is typing">
            <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
            <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
            <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
        </div>
    );
}