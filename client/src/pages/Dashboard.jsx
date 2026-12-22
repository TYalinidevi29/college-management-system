import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { crudApi } from "../services/api";
import { MODULES } from "../services/moduleConfig";

const ROUTES = { student: "/students", staff: "/staff", parents: "/parents", department: "/department" };

export default function Dashboard() {
  const { user } = useAuth();
  const [counts, setCounts] = useState({});

  useEffect(() => {
    Object.keys(MODULES).forEach((key) => {
      crudApi(MODULES[key].endpoint)
        .list()
        .then((data) => setCounts((c) => ({ ...c, [key]: data.length })))
        .catch(() => setCounts((c) => ({ ...c, [key]: "-" })));
    });
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <p className="muted">Welcome, {user.name}. You are logged in as {user.role}.</p>
      <div className="stat-grid">
        {Object.keys(MODULES).map((key) => (
          <Link key={key} to={ROUTES[key]} className="stat">
            <span className="stat-number">{counts[key] ?? "..."}</span>
            <span>{MODULES[key].title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
