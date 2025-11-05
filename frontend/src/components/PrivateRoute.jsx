// Purpose: protect routes; if not logged in, redirect to /login

import { Navigate, Outlet } from "react-router-dom";
import { getAuth } from "../api";

export default function PrivateRoute() {
  const auth = getAuth();
  // if no token (not logged in) -> kick to login
  if (!auth?.token) return <Navigate to="/login" replace />;
  // else render the child route
  return <Outlet />;
}
