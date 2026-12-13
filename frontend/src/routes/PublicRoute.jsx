import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";
export default function PublicRoute() {
  const { user, loading } = useAuth();
  return loading ? null : user ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <Outlet />
  );
}
