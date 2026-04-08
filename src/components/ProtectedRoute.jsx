import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

/**
 * ProtectedRoute — wraps routes that require authentication.
 * If not logged in, redirects to /login.
 * If `requiredRole` is specified, also checks the user's role.
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { token, role } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/app/dashboard" replace />;
  }

  return children;
}
