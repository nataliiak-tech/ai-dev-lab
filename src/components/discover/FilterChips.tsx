import { Icon } from "../../pages/discover/icons";
import { categories } from "../../pages/discover/data";

interface FilterChipsProps {
    active: string;
    onChange: (id: string) => void;
}

export default function FilterChips({ active, onChange }: FilterChipsProps) {
    return (
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-1" role="group" aria-label="Filter by category">
            {categories.map((cat) => {
                const isActive = active === cat.id;
                return (
                    <button
                        key={cat.id}
                        onClick={() => onChange(cat.id)}
                        aria-pressed={isActive}
                        className={
                            isActive
                                ? "px-5 min-h-[44px] rounded-lg font-semibold whitespace-nowrap bg-primary text-on-primary shadow-md transition-all flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                                : "px-5 min-h-[44px] rounded-lg font-semibold whitespace-nowrap bg-tertiary-fixed text-on-tertiary-fixed-variant hover:opacity-80 transition-all flex items-center gap-2 border border-outline-variant/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                        }
                    >
                        <Icon name={cat.icon} size={18} />
                        {cat.id}
                    </button>
                );
            })}
        </div>
    );
}