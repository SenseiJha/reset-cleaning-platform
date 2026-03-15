import { useEffect, useState } from "react";
import AdminView from "./components/AdminView";
import CustomerView from "./components/CustomerView";
import LandingPage from "./components/LandingPage";
import ProviderView from "./components/ProviderView";
import type { Role } from "./types";

export default function App() {
  const [role, setRole] = useState<Role | null>(() => {
    const saved = localStorage.getItem("reset_role");
    return (saved as Role) || null;
  });

  useEffect(() => {
    if (role) localStorage.setItem("reset_role", role);
    else localStorage.removeItem("reset_role");
  }, [role]);

  if (!role) return <LandingPage onSelectRole={setRole} />;
  if (role === "customer") return <CustomerView onBack={() => setRole(null)} />;
  if (role === "provider") return <ProviderView onBack={() => setRole(null)} />;
  if (role === "admin") return <AdminView onBack={() => setRole(null)} />;
  return null;
}
