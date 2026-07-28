import { Link } from "react-router-dom";

export default function AskAssistantFab() {
    return (
        <div className="fixed bottom-24 right-4 md:right-8 z-40 flex items-end gap-3 pointer-events-none">
            <div className="bg-white text-primary font-semibold px-4 py-2 rounded-2xl shadow-lg border border-outline-variant/20 text-sm">
                Ask me anything
            </div>
            <Link
                to="/chat"
                aria-label="Open AI travel assistant"
                className="w-14 h-14 rounded-full bg-secondary shadow-xl border-4 border-white flex items-center justify-center overflow-hidden transition-transform active:scale-90 pointer-events-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
                <img alt="" className="w-full h-full object-cover" src="https://i.pravatar.cc/100?img=12" />
            </Link>
        </div>
    );
}