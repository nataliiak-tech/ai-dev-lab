interface QuickChipsProps {
    onSelect: (text: string) => void;
    disabled?: boolean;
}

const chips = ["Flight status", "Recommend hotel", "Local transport", "Safety tips"];

export default function QuickChips({ onSelect, disabled }: QuickChipsProps) {
    return (
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar whitespace-nowrap pb-2">
            {chips.map((chip) => (
                <button
                    key={chip}
                    disabled={disabled}
                    onClick={() => onSelect(chip)}
                    className="px-4 py-2 bg-secondary-fixed/40 text-on-secondary-fixed-variant border border-outline-variant/20 rounded-full text-xs font-medium hover:bg-secondary-fixed/60 transition-colors disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                    {chip}
                </button>
            ))}
        </div>
    );
}