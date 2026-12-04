import React from "react";

// GitHub's underline tab bar, with an optional count pill next to each label.
export default function ProfileTabs({ tabs, activeTab, onSelect }) {
  return (
    <nav
      className="profile-tabs-nav"
      style={{
        background: "var(--color-header-bg)",
        borderBottom: "1px solid var(--color-surface-border)",
        overflowX: "auto",
      }}
    >
      <div className="profile-tabs" style={{ display: "flex", gap: "8px" }}>
        {tabs.map(({ id, label, Icon, count }) => {
          const isActive = id === activeTab;
          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={(event) => {
                event.preventDefault();
                onSelect(id);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 8px 10px",
                whiteSpace: "nowrap",
                color: "var(--color-heading)",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: isActive ? 600 : 400,
                borderBottom: `2px solid ${isActive ? "var(--color-tab-underline)" : "transparent"}`,
              }}
            >
              <Icon style={{ fontSize: "16px", color: "var(--color-text-muted)" }} />
              {label}
              {count !== undefined && (
                <span
                  style={{
                    background: "var(--color-counter-bg)",
                    borderRadius: "2em",
                    padding: "0 6px",
                    fontSize: "12px",
                    fontWeight: 500,
                    lineHeight: "18px",
                  }}
                >
                  {count}
                </span>
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
