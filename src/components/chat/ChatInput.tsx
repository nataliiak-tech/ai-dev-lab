import { useState, FormEvent } from "react";
import Icon from "../Icon";

interface ChatInputProps {
    onSend: (text: string) => void;
    disabled: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
    const [value, setValue] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmed = value.trim();
        if (!trimmed || disabled) return;
        onSend(trimmed);
        setValue("");
    };

    return (
        <form className="relative flex items-center gap-3" onSubmit={handleSubmit}>
            <button
                type="button"
                disabled={disabled}
                className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-variant/50 rounded-full transition-colors active:scale-90 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
                <Icon name="attach_file" />
            </button>

            <div className="flex-1 relative">
                <input
                    className="w-full bg-white border border-outline-variant/60 rounded-full px-6 py-3.5 pr-14 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm disabled:opacity-60"
                    placeholder="Type a message..."
                    value={value}
                    disabled={disabled}
                    onChange={(e) => setValue(e.target.value)}
                    aria-label="Message"
                />
                <button
                    type="submit"
                    disabled={disabled || !value.trim()}
                    className="absolute right-2 top-1.5 bottom-1.5 w-10 h-10 bg-primary text-on-primary rounded-full flex items-center justify-center transition-all hover:opacity-90 active:scale-90 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    aria-label="Send message"
                >
                    <Icon name="send" />
                </button>
            </div>

            <button
                type="button"
                disabled={disabled}
                className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-variant/50 rounded-full transition-colors active:scale-90 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
                <Icon name="mic" />
            </button>
        </form>
    );
}