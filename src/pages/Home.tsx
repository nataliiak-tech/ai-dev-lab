import { useMemo, useState } from "react";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import SearchBar from "../components/discover/SearchBar";
import FilterChips from "../components/discover/FilterChips";
import DestinationCard from "../components/discover/DestinationCard";
import AskAssistantFab from "../components/discover/AskAssistantFab";
import { destinations } from "./discover/data";

export default function Home() {
    const [query, setQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [saved, setSaved] = useState<Set<number>>(new Set());

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return destinations.filter((d) => {
            const matchesCategory = activeCategory === "All" || d.category === activeCategory;
            const matchesQuery = q.length === 0 || `${d.name} ${d.country}`.toLowerCase().includes(q);
            return matchesCategory && matchesQuery;
        });
    }, [query, activeCategory]);

    function toggleSaved(id: number) {
        setSaved((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    }

    return (
        <div className="bg-surface text-on-surface min-h-screen">
            <Header />

            <main className="pt-20 pb-28 px-4 md:px-10 max-w-[1280px] mx-auto space-y-6">
                <section className="space-y-4">
                    <SearchBar value={query} onChange={setQuery} />
                    <FilterChips active={activeCategory} onChange={setActiveCategory} />
                </section>

                <section aria-live="polite">
                    <p className="text-sm text-on-surface-variant mb-3">
                        {filtered.length} {filtered.length === 1 ? "destination" : "destinations"}
                    </p>

                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {filtered.map((d) => (
                                <DestinationCard key={d.id} destination={d} isSaved={saved.has(d.id)} onToggleSave={toggleSaved} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 border border-dashed border-outline-variant rounded-2xl">
                            <p className="font-semibold text-on-surface mb-1">No destination found</p>
                            <p className="text-sm text-on-surface-variant mb-4">Try a different place or category.</p>
                            <button
                                onClick={() => {
                                    setQuery("");
                                    setActiveCategory("All");
                                }}
                                className="px-4 py-2 bg-primary text-on-primary rounded-full text-sm font-medium"
                            >
                                Show all destinations
                            </button>
                        </div>
                    )}
                </section>
            </main>

            <AskAssistantFab />
            <BottomNav />
        </div>
    );
}