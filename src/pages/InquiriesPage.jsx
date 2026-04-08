import useAuth from "../hooks/useAuth";
import UserInquiriesPage from "./user/UserInquiriesPage";
import AdminInquiriesPage from "./admin/AdminInquiriesPage";

export default function InquiriesPage() {
  const { role } = useAuth();
  if (role === "admin") return <AdminInquiriesPage />;
  return <UserInquiriesPage />;
}
