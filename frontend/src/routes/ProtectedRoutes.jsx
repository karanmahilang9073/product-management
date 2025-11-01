import React from 'react'
import { Navigate, Outlet } from "react-router-dom";
 import { isAuthenticated } from "../services/AuthServices";

const ProtectedRoutes = () => {
  return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoutes;