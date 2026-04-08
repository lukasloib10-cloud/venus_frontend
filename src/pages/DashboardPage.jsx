import useAuth from "../hooks/useAuth";
import AdminDashboard from "./admin/AdminDashboardPage";
import UserDashboard from "./user/UserDashboardPage";

export default function DashboardPage() {
  const { role } = useAuth();

  if (role === "admin") {
    return <AdminDashboard />;
  }

  return <UserDashboard />;
}
