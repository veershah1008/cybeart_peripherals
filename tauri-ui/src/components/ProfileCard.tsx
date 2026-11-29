import { useState } from "react";

type ProfileId = "profile1" | "profile2";

export function ProfileCard() {
  const [activeProfile, setActiveProfile] = useState<ProfileId>("profile1");

  return (
    <section className="card bottom-card profile-card">
      <div className="card-header-row">
        <h2 className="card-heading">Profile</h2>
        <span className="card-chevron" aria-hidden="true">›</span>
      </div>

      <div className="profile-list">
        <button
          type="button"
          className={`profile-item ${activeProfile === "profile1" ? "active" : ""}`}
          onClick={() => setActiveProfile("profile1")}
        >
          <span className="profile-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <line x1="6" y1="12" x2="10" y2="12" />
              <line x1="8" y1="10" x2="8" y2="14" />
              <line x1="15" y1="13" x2="15.01" y2="13" />
              <line x1="18" y1="11" x2="18.01" y2="11" />
              <rect x="2" y="6" width="20" height="12" rx="4" />
            </svg>
          </span>
          <span className="profile-text">
            <span className="profile-name">Profile 1</span>
            <span className="profile-sub">Gaming</span>
          </span>
        </button>

        <button
          type="button"
          className={`profile-item ${activeProfile === "profile2" ? "active" : ""}`}
          onClick={() => setActiveProfile("profile2")}
        >
          <span className="profile-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="7" width="18" height="13" rx="2" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </span>
          <span className="profile-text">
            <span className="profile-name">Profile 2</span>
            <span className="profile-sub">Work</span>
          </span>
        </button>

        <button type="button" className="profile-item profile-new">
          <span className="profile-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </span>
          <span className="profile-text">
            <span className="profile-name">New Profile</span>
          </span>
        </button>
      </div>
    </section>
  );
}
