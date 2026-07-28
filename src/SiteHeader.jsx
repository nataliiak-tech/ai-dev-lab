import { Icon } from "./icons";

export function SiteHeader({ title, backHref = "/" }) {
  return (
    <header className="subpage-header">
      <div className="subpage-header-inner">
        <a className="icon-link" href={backHref} aria-label="Back to home">
          <Icon name="back" />
        </a>
        <a className="brand subpage-brand" href="/" aria-label="FindYourWay home">
          <span className="brand-mark"><Icon name="compass" size={24} /></span>
          <span>{title || "FindYourWay"}</span>
        </a>
        <a className="header-profile-link" href="/profile/" aria-label="Open profile">
          <span className="avatar">NK</span>
        </a>
      </div>
    </header>
  );
}

export function SubpageNavigation({ active }) {
  return (
    <nav className="mobile-nav subpage-nav" aria-label="Mobile navigation">
      <a className={active === "home" ? "active" : ""} href="/">
        <Icon name="home" /><span>Home</span>
      </a>
      <a className={active === "chat" ? "active" : ""} href="/chat/">
        <Icon name="sparkles" /><span>AI Guide</span>
      </a>
      <a href="/#favorites"><Icon name="bookmark" /><span>Saved</span></a>
      <a className={active === "profile" ? "active" : ""} href="/profile/">
        <Icon name="user" /><span>Profile</span>
      </a>
    </nav>
  );
}
