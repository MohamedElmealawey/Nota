import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PublicRoute = () => {
  const { token } = useContext(AuthContext);
  return token ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoute;