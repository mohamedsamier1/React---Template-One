import { Navigate, Outlet,useLocation } from "react-router";
import useAuth from "../hooks/useAuth";
function ProtectedRoute() {
  const { isLoging } = useAuth();
  const location = useLocation();
  if (!isLoging) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return <Outlet/>;
}
export default ProtectedRoute;
