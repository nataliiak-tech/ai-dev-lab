import { Icon } from "../../pages/discover/icons";
import { Destination } from "../../pages/discover/data";

interface DestinationCardProps {
    destination: Destination;
    isSaved: boolean;
    onToggleSave: (id: number) => void;
}

export default function DestinationCard({ destination, isSaved, onToggleSave }: DestinationCardProps) {
    return (
        <article className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/20 relative transition-all hover:shadow-lg">
            <div className="relative aspect-[16/9] w-full bg-surface-variant">
                <img
                    className="w-full h-full object-cover"
                    src={destination.image}
                    alt={destination.alt}
                    loading="lazy"
                />
                <button
                    onClick={() => onToggleSave(destination.id)}
                    aria-label={`${isSaved ? "Remove" : "Save"} ${destination.name}`}
                    aria-pressed={isSaved}
                    className={`absolute top-2 right-2 w-9 h-9 flex items-center justify-center rounded-full shadow-sm transition-transform active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                        isSaved ? "bg-error text-white" : "bg-white/90 text-on-surface-variant"
                    }`}
                >
                    <Icon name="heart" size={18} />
                </button>
                <div className="absolute bottom-2 left-2 bg-secondary text-on-secondary px-2 py-1 rounded-lg text-xs font-bold shadow-sm">
                    ${destination.price.toLocaleString()}
                </div>
            </div>
            <div className="p-3">
                <h3 className="font-semibold text-on-surface truncate">
                    {destination.name}, {destination.country}
                </h3>
                <div className="flex items-center gap-1 mt-1 text-amber-500">
                    <Icon name="star" size={14} className="fill-current" />
                    <span className="text-xs font-medium text-on-surface-variant">{destination.rating.toFixed(1)}</span>
                </div>
            </div>
        </article>
    );
}