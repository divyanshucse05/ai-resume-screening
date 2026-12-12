import { LogOut, Sparkles, X } from "lucide-react";

export default function Sidebar({
  user,
  items,
  activeItem,
  onSelect,
  onLogout,
  open,
  onClose,
}) {
  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-top">
          <div className="brand">
            <div className="brand-icon">
              <Sparkles size={18} />
            </div>
            <div>
              <h1>TalentPulse AI</h1>
              <p>{user.role === "admin" ? "Admin Workspace" : "Candidate Portal"}</p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm sidebar-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={16} />
          </button>
        </div>

        <div className="user-card">
          <div className="user-avatar">{(user.name || "U")[0].toUpperCase()}</div>
          <div className="user-info">
            <div className="user-name">{user.name}</div>
            <div className="user-email">{user.email}</div>
          </div>
          <span className={`role-tag ${user.role}`}>{user.role}</span>
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeItem === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`side-nav-item ${active ? "active" : ""}`}
                onClick={() => {
                  onSelect(item.id);
                  onClose();
                }}
              >
                <Icon size={17} />
                <span>{item.label}</span>
                {item.badge !== undefined && <span className="nav-badge">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="btn btn-secondary" style={{ width: "100%" }} onClick={onLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
