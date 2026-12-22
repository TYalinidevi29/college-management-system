import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Student from "./pages/Student";
import Staff from "./pages/Staff";
import Parents from "./pages/Parents";
import Department from "./pages/Department";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="center-text">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function GuestOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="center-text">Loading...</p>;
  if (user) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><Registration /></GuestOnly>} />

      <Route element={<Protected><Layout /></Protected>}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<Student />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/parents" element={<Parents />} />
        <Route path="/department" element={<Department />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
