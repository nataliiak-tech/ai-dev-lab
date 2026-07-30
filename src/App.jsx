"use client";

import { useMemo, useState } from "react";
import { categories, destinations } from "./data";
import { Icon } from "./icons";

function Header() {
  return (
    <header className="store-header">
      <div className="store-header-inner">
        <a className="store-logo" href="#top" aria-label="FindYourWay home">
          <Icon name="compass" size={20} />
        </a>
        <nav aria-label="Primary navigation">
          <a href="#discover">Destinations</a>
          <a href="#stories">Journeys</a>
          <a href="/chat/">AI Guide</a>
          <a href="/profile/">Account</a>
        </nav>
        <a className="store-account" href="/profile/" aria-label="Open account">
          <Icon name="user" size={19} />
        </a>
      </div>
    </header>
  );
}

function DestinationCard({ destination, isSaved, onToggleSave }) {
  return (
    <article className="store-card">
      <img alt={destination.alt} loading="lazy" src={destination.image} />
      <div className="store-card-shade" />
      <div className="store-card-copy">
        <p>{destination.country}</p>
        <h3>{destination.name}</h3>
        <span>From ${destination.price.toLocaleString()} · {destination.rating.toFixed(1)} ★</span>
      </div>
      <button
        aria-label={`${isSaved ? "Remove" : "Save"} ${destination.name}`}
        aria-pressed={isSaved}
        className={isSaved ? "store-save saved" : "store-save"}
        onClick={() => onToggleSave(destination.id)}
        type="button"
      >
        <Icon name="heart" size={19} />
      </button>
    </article>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [saved, setSaved] = useState(new Set([1]));

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    return destinations.filter((item) => {
      const categoryMatch = activeCategory === "All" || item.category === activeCategory;
      const queryMatch = !value || `${item.name} ${item.country} ${item.category}`.toLowerCase().includes(value);
      return categoryMatch && queryMatch;
    });
  }, [activeCategory, query]);

  function toggleSaved(id) {
    setSaved((current) => {
      const next = new Set(current);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div className="store-site">
      <Header />
      <main>
        <section className="store-hero" id="top">
          <div className="store-hero-media" />
          <div className="store-hero-copy">
            <p className="store-kicker">FindYourWay</p>
            <h1>Go somewhere<br />worth remembering.</h1>
            <p>Exceptional places, thoughtfully selected. A simpler way to discover your next journey.</p>
            <div className="store-actions">
              <a className="store-primary" href="#discover">Explore destinations</a>
              <a className="store-link" href="/chat/">Plan with AI <span>›</span></a>
            </div>
          </div>
        </section>

        <section className="store-intro">
          <p className="store-kicker">Travel, reconsidered.</p>
          <h2>Less searching.<br /><span>More feeling.</span></h2>
          <p className="store-intro-text">We bring together inspiring stays, distinct landscapes and local character—so every choice feels personal from the start.</p>
        </section>

        <section className="store-discover" id="discover">
          <div className="store-section-title">
            <div>
              <p className="store-kicker">The latest places</p>
              <h2>Destinations to dream about.</h2>
            </div>
            <form
              className="store-search"
              onSubmit={(event) => {
                event.preventDefault();
                document.getElementById("destination-grid")?.scrollIntoView({ behavior: "smooth" });
              }}
              role="search"
            >
              <Icon name="search" size={18} />
              <label className="sr-only" htmlFor="store-search">Search destinations</label>
              <input id="store-search" onChange={(event) => setQuery(event.target.value)} placeholder="Search" type="search" value={query} />
            </form>
          </div>

          <div className="store-filters">
            {categories.map((category) => (
              <button
                aria-pressed={activeCategory === category.id}
                className={activeCategory === category.id ? "active" : ""}
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                type="button"
              >
                {category.id}
              </button>
            ))}
          </div>

          {filtered.length ? (
            <div className="store-grid" id="destination-grid">
              {filtered.map((destination) => (
                <DestinationCard destination={destination} isSaved={saved.has(destination.id)} key={destination.id} onToggleSave={toggleSaved} />
              ))}
            </div>
          ) : (
            <div className="store-empty">
              <h3>No place found.</h3>
              <p>Try another destination or show everything.</p>
              <button onClick={() => { setQuery(""); setActiveCategory("All"); }} type="button">Show all</button>
            </div>
          )}
        </section>

        <section className="store-feature store-feature-dark" id="stories">
          <div className="store-feature-copy">
            <p className="store-kicker">The AI travel guide</p>
            <h2>Ideas that understand you.</h2>
            <p>Tell Alex what kind of trip you want. Get a focused plan shaped around your dates, budget and pace.</p>
            <a href="/chat/">Start a conversation <span>›</span></a>
          </div>
          <div className="store-phone" aria-hidden="true">
            <div className="store-phone-top" />
            <div className="store-chat-line short">A different kind of city break?</div>
            <div className="store-chat-line answer">Try Copenhagen for design, food and effortless cycling.</div>
            <div className="store-chat-line short last">Build my weekend plan</div>
          </div>
        </section>

        <section className="store-feature store-feature-image">
          <div className="store-feature-photo" />
          <div className="store-feature-copy">
            <p className="store-kicker">Slow travel</p>
            <h2>Stay longer.<br />Notice more.</h2>
            <p>Thoughtful itineraries leave space for the unplanned—the coffee around the corner, the quiet beach, the road you take twice.</p>
            <a href="#discover">Find your place <span>›</span></a>
          </div>
        </section>

        <section className="store-values">
          <div>
            <Icon name="sparkles" size={26} />
            <h3>Curated with care.</h3>
            <p>Fewer places, better choices.</p>
          </div>
          <div>
            <Icon name="shield" size={26} />
            <h3>Clear from the start.</h3>
            <p>Simple pricing, useful context.</p>
          </div>
          <div>
            <Icon name="heart" size={26} />
            <h3>Made for you.</h3>
            <p>Save {saved.size} {saved.size === 1 ? "favourite" : "favourites"} and shape your journey.</p>
          </div>
        </section>

        <section className="store-final" id="favorites">
          <p className="store-kicker">Your next journey</p>
          <h2>Somewhere is waiting.</h2>
          <p>Start with one place. We’ll help with the rest.</p>
          <a className="store-primary" href="/chat/">Plan your trip</a>
        </section>
      </main>

      <footer className="store-footer">
        <a className="store-logo" href="#top"><Icon name="compass" size={18} /></a>
        <p>FindYourWay. Travel with intention.</p>
        <div><a href="#discover">Destinations</a><a href="/chat/">AI Guide</a><a href="/profile/">Account</a></div>
      </footer>
    </div>
  );
}
