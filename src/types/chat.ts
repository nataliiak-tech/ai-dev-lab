export interface Suggestion {
    icon: string;
    title: string;
    subtitle: string;
}

export interface ChatMessage {
    id: string;
    sender: "user" | "ai" | "error";
    text: string;
    time: string;
    suggestions?: Suggestion[];
}