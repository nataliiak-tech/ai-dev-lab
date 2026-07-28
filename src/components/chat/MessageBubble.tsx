import { ChatMessage } from "../../types/chat";
import SuggestionCard from "./SuggestionCard";
import Icon from "../Icon";

interface MessageBubbleProps {
    message: ChatMessage;
    onRetry?: () => void;
}

export default function MessageBubble({ message, onRetry }: MessageBubbleProps) {
    if (message.sender === "user") {
        return (
            <div className="flex items-start justify-end gap-3 max-w-[85%] self-end ml-auto">
                <div className="flex flex-col items-end gap-1">
                    <div className="message-user px-5 py-4 text-on-primary shadow-lg">
                        <p className="whitespace-pre-wrap break-words">{message.text}</p>
                    </div>
                    <span className="text-[10px] text-on-surface-variant/60 mr-2">{message.time}</span>
                </div>
            </div>
        );
    }

    if (message.sender === "error") {
        return (
            <div className="flex items-start gap-3 max-w-[85%]">
                <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-error-container text-on-error-container">
                    <Icon name="error" className="!text-lg" />
                </div>
                <div className="flex flex-col gap-2">
                    <div className="message-ai bg-error-container px-5 py-4 text-on-error-container shadow-sm">
                        <p>{message.text}</p>
                    </div>
                    <button
                        onClick={onRetry}
                        className="self-start px-4 py-2 bg-error text-white rounded-full text-sm font-medium hover:opacity-90 transition-opacity active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-error flex items-center gap-2"
                    >
                        <Icon name="refresh" className="!text-base" />
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    // AI message
    return (
        <div className="flex items-start gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 shadow-sm border border-outline-variant/30">
                <img alt="AI Assistant" className="w-full h-full object-cover" src="https://i.pravatar.cc/100?img=12" />
            </div>
            <div className="flex flex-col gap-1">
                <div className="message-ai glass-card px-5 py-4 text-on-surface shadow-sm transition-all duration-300 hover:shadow-md">
                    <p className="whitespace-pre-wrap break-words mb-4 last:mb-0">{message.text}</p>
                    {message.suggestions && (
                        <div className="grid grid-cols-1 gap-3">
                            {message.suggestions.map((s) => (
                                <SuggestionCard key={s.title} {...s} />
                            ))}
                        </div>
                    )}
                </div>
                <span className="text-[10px] text-on-surface-variant/60 ml-2">{message.time}</span>
            </div>
        </div>
    );
}