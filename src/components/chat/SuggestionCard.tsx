import Icon from "../Icon";
import { Suggestion } from "../../types/chat";

export default function SuggestionCard({ icon, title, subtitle }: Suggestion) {
    return (
        <button className="w-full p-3 bg-surface-container-low rounded-xl border border-outline-variant/20 flex items-center gap-4 hover:bg-surface-container transition-colors text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary group">
            <div className="w-12 h-12 bg-secondary-container/20 rounded-lg flex items-center justify-center text-secondary flex-shrink-0">
                <Icon name={icon} />
            </div>
            <div className="flex-1">
                <h4 className="font-medium text-on-surface">{title}</h4>
                <p className="text-xs text-on-surface-variant">{subtitle}</p>
            </div>
            <Icon name="chevron_right" className="text-outline-variant group-hover:text-primary transition-colors" />
        </button>
    );
}