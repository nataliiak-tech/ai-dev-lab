"use client";

import { useMemo, useState } from "react";
import { categories, destinations } from "./data";
import { Icon } from "./icons";

function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="FindYourWay home">
          <span className="brand-mark"><Icon name="compass" size={26} /></span>
          <span>FindYourWay</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a className="active" href="#discover">Discover</a>
          <a href="#favorites">Saved trips</a>
          <button className="profile-button" type="button">
            <span className="avatar">NK</span>
            <span>My profile</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ query, setQuery }) {
  function submitSearch(event) {
    event.preventDefault();
    document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Your next story starts here</p>
        <h1>Where will you go next?</h1>
        <p className="hero-description">
          Explore hand-picked destinations and find a journey that feels exactly right.
        </p>
      </div>
      <form className="search-form" onSubmit={submitSearch} role="search">
        <Icon name="search" size={22} />
        <label className="sr-only" htmlFor="destination-search">Search destinations</label>
        <input
          id="destination-search"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a city, country, or experience"
          type="search"
          value={query}
        />
        <button type="submit">Explore <Icon name="arrow" size={18} /></button>
      </form>
      <div className="hero-notes" aria-label="Travel planning benefits">
        <span>Curated places</span>
        <span>Transparent prices</span>
        <span>Personal guidance</span>
      </div>
    </section>
  );
}

function Filters({ activeCategory, setActiveCategory }) {
  return (
    <div className="filters" aria-label="Destination categories">
      {categories.map((category) => (
        <button
          aria-pressed={activeCategory === category.id}
          className={activeCategory === category.id ? "filter active" : "filter"}
          key={category.id}
          onClick={() => setActiveCategory(category.id)}
          type="button"
        >
          <Icon name={category.icon} size={18} />
          {category.id}
        </button>
      ))}
    </div>
  );
}

function DestinationCard({ destination, isSaved, onToggleSave }) {
  return (
    <article className="destination-card">
      <div className="card-image">
        <img
          alt={destination.alt}
          height="450"
          loading="lazy"
          src={destination.image}
          width="800"
        />
        <span className="price">From ${destination.price.toLocaleString()}</span>
        <button
          aria-label={`${isSaved ? "Remove" : "Save"} ${destination.name}`}
          aria-pressed={isSaved}
          className={isSaved ? "save-button saved" : "save-button"}
          onClick={() => onToggleSave(destination.id)}
          type="button"
        >
          <Icon name="heart" size={20} />
        </button>
      </div>
      <div className="card-content">
        <div>
          <h3>{destination.name}</h3>
          <p>{destination.country}</p>
        </div>
        <div className="rating" aria-label={`${destination.rating} out of 5 stars`}>
          <Icon name="star" size={16} />
          <span>{destination.rating.toFixed(1)}</span>
        </div>
      </div>
    </article>
  );
}

function Assistant({ isOpen, setIsOpen }) {
  return (
    <>
      {isOpen && (
        <aside className="assistant-panel" aria-label="Travel assistant">
          <button
            aria-label="Close travel assistant"
            className="assistant-close"
            onClick={() => setIsOpen(false)}
            type="button"
          >
            <Icon name="close" size={18} />
          </button>
          <span className="assistant-icon"><Icon name="sparkles" size={22} /></span>
          <p className="assistant-label">Travel assistant</p>
          <h2>Need a little inspiration?</h2>
          <p>Tell me your budget, dates, and the kind of trip you want.</p>
          <button
            className="assistant-action"
            onClick={() => {
              setIsOpen(false);
              document.getElementById("destination-search")?.focus();
            }}
            type="button"
          >
            Start with a destination
          </button>
        </aside>
      )}
      <button
        aria-expanded={isOpen}
        aria-label="Open travel assistant"
        className="assistant-fab"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <Icon name="sparkles" size={23} />
        <span>Ask your travel advisor</span>
      </button>
    </>
  );
}

function MobileNavigation({ savedCount }) {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      <a className="active" href="#top"><Icon name="home" /><span>Home</span></a>
      <a href="#destination-search"><Icon name="search" /><span>Search</span></a>
      <a href="#favorites">
        <span className="nav-icon"><Icon name="bookmark" />{savedCount > 0 && <b>{savedCount}</b>}</span>
        <span>Saved</span>
      </a>
      <button type="button"><Icon name="user" /><span>Profile</span></button>
    </nav>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [saved, setSaved] = useState(new Set([1]));
  const [assistantOpen, setAssistantOpen] = useState(false);

  const filteredDestinations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return destinations.filter((destination) => {
      const matchesCategory =
        activeCategory === "All" || destination.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${destination.name} ${destination.country} ${destination.category}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  function toggleSaved(id) {
    setSaved((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <>
      <Header />
      <main>
        <Hero query={query} setQuery={setQuery} />
        <section className="discover-section" id="discover">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Thoughtfully selected</p>
              <h2>Destinations worth the journey</h2>
            </div>
            <p>Beautiful places, clear pricing, and fewer decisions between you and your trip.</p>
          </div>
          <Filters activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
          <div aria-live="polite" className="results-meta">
            {filteredDestinations.length} {filteredDestinations.length === 1 ? "destination" : "destinations"}
          </div>
          {filteredDestinations.length > 0 ? (
            <div className="destination-grid" id="destinations">
              {filteredDestinations.map((destination) => (
                <DestinationCard
                  destination={destination}
                  isSaved={saved.has(destination.id)}
                  key={destination.id}
                  onToggleSave={toggleSaved}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Icon name="compass" size={30} />
              <h3>No destination found</h3>
              <p>Try a different place or browse all categories.</p>
              <button
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All");
                }}
                type="button"
              >
                Show all destinations
              </button>
            </div>
          )}
        </section>
        <section className="saved-summary" id="favorites">
          <div>
            <p className="eyebrow">Your shortlist</p>
            <h2>{saved.size ? `${saved.size} saved ${saved.size === 1 ? "place" : "places"}` : "Save places you love"}</h2>
          </div>
          <p>Keep your favorite ideas together while you decide where to go.</p>
        </section>
      </main>
      <Assistant isOpen={assistantOpen} setIsOpen={setAssistantOpen} />
      <MobileNavigation savedCount={saved.size} />
    </>
  );
}
