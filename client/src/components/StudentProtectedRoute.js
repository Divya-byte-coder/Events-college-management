import React from "react";
import { Navigate } from "react-router-dom";

const StudentProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("studentToken");

  if (!token) {
    return <Navigate to="/student-login" />;
  }

  return children;
};

export default StudentProtectedRoute;
