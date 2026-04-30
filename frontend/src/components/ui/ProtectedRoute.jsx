import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Loader } from "./Loader";

export const ProtectedRoute = () => {
  const { token, loading } = useAuth();

  if (loading) {
    return <Loader label="Restoring your workspace..." />;
  }

  return token ? <Outlet /> : <Navigate to="/login" replace />;
};
