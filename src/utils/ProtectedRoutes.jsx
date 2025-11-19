import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

export default function ProtectedRoutes() {
  // const admin = JSON.parse(localStorage.getItem("admin"));
    const admin = true;


  return admin  ? <Outlet /> : <Navigate to="/sign-in" />;
}
