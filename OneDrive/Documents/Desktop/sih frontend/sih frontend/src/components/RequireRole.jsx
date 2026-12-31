import { Navigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";

// roles na do to sirf login zaroori hai
export default function RequireRole({ roles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/courses" replace />;
  return children;
}
