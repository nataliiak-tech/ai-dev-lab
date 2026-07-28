"use client";

import { useState } from "react";
import { Icon } from "./icons";
import { SiteHeader, SubpageNavigation } from "./SiteHeader";

const sections = [
  {
    title: "Account",
    items: [
      { icon: "user", label: "Personal information", value: "Nataliia Koval" },
      { icon: "mail", label: "Email address", value: "nataliia@example.com" },
      { icon: "card", label: "Payment methods", value: "1 saved card" },
    ],
  },
  {
    title: "Travel preferences",
    items: [
      { icon: "plane", label: "Home airport", value: "Rome" },
      { icon: "bell", label: "Price alerts", value: "On" },
      { icon: "shield", label: "Privacy and security", value: "" },
    ],
  },
];

export default function ProfilePage() {
  const [notice, setNotice] = useState("");

  function selectSetting(label) {
    setNotice(`${label} is ready to configure in the next project step.`);
  }

  return (
    <div className="subpage profile-page">
      <SiteHeader title="My profile" />
      <main className="profile-main">
        <section className="profile-hero">
          <div className="profile-avatar">NK</div>
          <div>
            <p className="eyebrow">Traveller profile</p>
            <h1>Nataliia Koval</h1>
            <p>Member since 2026 · 3 saved destinations</p>
          </div>
          <button onClick={() => selectSetting("Profile photo")} type="button">
            <Icon name="camera" size={18} /> Change photo
          </button>
        </section>

        {notice && <div className="profile-notice" role="status">{notice}</div>}

        <div className="settings-layout">
          {sections.map((section) => (
            <section className="settings-section" key={section.title}>
              <h2>{section.title}</h2>
              <div className="settings-card">
                {section.items.map((item) => (
                  <button key={item.label} onClick={() => selectSetting(item.label)} type="button">
                    <span className="setting-icon"><Icon name={item.icon} size={20} /></span>
                    <span className="setting-copy">
                      <strong>{item.label}</strong>
                      {item.value && <small>{item.value}</small>}
                    </span>
                    <Icon name="chevron" size={20} />
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>

        <button className="sign-out-button" onClick={() => setNotice("Sign out is disabled in this demo.")} type="button">
          <Icon name="logout" size={19} /> Sign out
        </button>
      </main>
      <SubpageNavigation active="profile" />
    </div>
  );
}
