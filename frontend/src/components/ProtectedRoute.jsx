import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";

function ProtectedRoute({ element, role }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location.pathname }} replace />;
  }
  if (role && user.role !== role) {
    return <Navigate to="/paniers" replace />;
  }
  return element;
}
export default ProtectedRoute;
