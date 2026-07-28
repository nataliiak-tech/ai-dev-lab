import { Icon } from "../../pages/discover/icons";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <div className="relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-outline">
                <Icon name="search" size={20} />
            </div>
            <input
                className="w-full h-14 pl-12 pr-4 rounded-full border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-on-surface shadow-sm"
                placeholder="Where to next?"
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                aria-label="Search destinations"
            />
        </div>
    );
}