import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const auth = useContext(AuthContext);

  if (!auth || !auth.user) {
    return <Navigate to="/admin-login" />;
  }

  return children;
};

export default ProtectedRoute;
// import React, { useContext } from "react";
// import { Navigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";

// const ProtectedRoute = ({ children, role }) => {
//   const { user } = useContext(AuthContext);

//   // If not logged in
//   if (!user) {
//     return <Navigate to="/admin-login" />;
//   }

//   // If role does not match
//   if (role && user.role !== role) {
//     return <Navigate to="/" />;
//   }

//   return children;
// };

// export default ProtectedRoute;
