import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/students", label: "Students" },
    { to: "/staff", label: "Staff" },
    { to: "/parents", label: "Parents" },
    { to: "/department", label: "Departments" },
  ];

  return (
    <div className="app">
      <aside className={"sidebar" + (open ? " open" : "")}>
        <div className="brand">College Manager</div>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            Menu
          </button>
          <div className="user-info">
                       {user.profileImage ? (
              <img src={user.profileImage} alt="Profile" className="avatar" />
            ) : (
              <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
            )}
            <span>
              {user.name} ({user.role})
            </span>
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
