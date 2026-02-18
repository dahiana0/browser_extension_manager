import { useState } from "react";
import "./App.css";

const EXTENSIONS = [
  {
    id: 1,
    name: "DevLens",
    desc: "Quickly inspect page layouts and visualize element boundaries.",
    icon: "🔍",
    bg: "#1e3a2f",
    active: true,
  },
  {
    id: 2,
    name: "StyleSpy",
    desc: "Instantly analyze and copy CSS from any webpage element.",
    icon: "🎨",
    bg: "#1e2e3a",
    active: true,
  },
  {
    id: 3,
    name: "SpeedBoost",
    desc: "Optimizes browser resource usage to accelerate page loading.",
    icon: "⚡",
    bg: "#3a2a1e",
    active: false,
  },
  {
    id: 4,
    name: "JSONWizard",
    desc: "Formats, validates, and prettifies JSON responses in-browser.",
    icon: "🧙",
    bg: "#2e1e3a",
    active: true,
  },
  {
    id: 5,
    name: "TabMaster Pro",
    desc: "Organizes browser tabs into groups and sessions.",
    icon: "📁",
    bg: "#1e2a3a",
    active: true,
  },
  {
    id: 6,
    name: "ViewportBuddy",
    desc: "Simulates various screen resolutions directly within the browser.",
    icon: "📱",
    bg: "#1e2e3a",
    active: false,
  },
  {
    id: 7,
    name: "Markup Notes",
    desc: "Enables annotation and notes directly onto webpages for collaborative debugging.",
    icon: "📝",
    bg: "#1e2a3a",
    active: true,
  },
  {
    id: 8,
    name: "GridGuides",
    desc: "Overlay customizable grids and alignment guides on any webpage.",
    icon: "⊞",
    bg: "#2a1e3a",
    active: false,
  },
  {
    id: 9,
    name: "Palette Picker",
    desc: "Instantly extracts color palettes from any webpage.",
    icon: "🎨",
    bg: "#1e3a35",
    active: true,
  },
  {
    id: 10,
    name: "LinkChecker",
    desc: "Scans and highlights broken links on any page.",
    icon: "🔗",
    bg: "#3a2e1e",
    active: true,
  },
  {
    id: 11,
    name: "DOM Snapshot",
    desc: "Capture and export DOM structures quickly.",
    icon: "📸",
    bg: "#1e2e3a",
    active: false,
  },
  {
    id: 12,
    name: "ConsolePlus",
    desc: "Enhanced developer console with advanced filtering and logging.",
    icon: "💻",
    bg: "#1e3a28",
    active: true,
  },
];

function Toggle({ checked, onChange }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="toggle-track" />
      <span className="toggle-thumb" />
    </label>
  );
}

export default function App() {
  const [extensions, setExtensions] = useState(EXTENSIONS);
  const [filter, setFilter] = useState("All");

  const toggle = (id) =>
    setExtensions((prev) =>
      prev.map((e) => (e.id === id ? { ...e, active: !e.active } : e))
    );

  const remove = (id) =>
    setExtensions((prev) => prev.filter((e) => e.id !== id));

  const visible = extensions.filter((e) => {
    if (filter === "Active") return e.active;
    if (filter === "Inactive") return !e.active;
    return true;
  });

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="brand-icon">⊗</div>
          Extensions
        </div>
        <button className="navbar-settings" title="Settings">
          ⚙
        </button>
      </nav>

      <main className="main">
        <div className="list-header">
          <h1 className="list-title">Extensions List</h1>
          <div className="filter-group">
            {["All", "Active", "Inactive"].map((f) => (
              <button
                key={f}
                className={`filter-btn ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="extensions-grid">
          {visible.map((ext, i) => (
            <div
              className="ext-card"
              key={ext.id}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="ext-info">
                <div className="ext-icon" style={{ background: ext.bg }}>
                  {ext.icon}
                </div>
                <div className="ext-text">
                  <h3>{ext.name}</h3>
                  <p>{ext.desc}</p>
                </div>
              </div>
              <div className="ext-actions">
                <button className="remove-btn" onClick={() => remove(ext.id)}>
                  Remove
                </button>
                <Toggle
                  checked={ext.active}
                  onChange={() => toggle(ext.id)}
                />
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}