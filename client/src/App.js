import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";

import RoleSelection from "./pages/RoleSelection";

import AdminLogin from "./pages/AdminLogin";
import AdminSignup from "./pages/AdminSignin";
import AdminDashboard from "./pages/AdminDashboard";

import StudentSignup from "./pages/StudentSignup";
import StudentLogin from "./pages/StudentLogin";
import StudentDashboard from "./pages/StudentDashboard";

import ProtectedRoute from "./components/ProtectedRoute";
import StudentProtectedRoute from "./components/StudentProtectedRoute";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>

            {/* Role Selection */}
            <Route path="/" element={<RoleSelection />} />

            {/* Admin Routes */}
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-signup" element={<AdminSignup />} />
            <Route
              path="/admin-dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Student Routes */}
            <Route path="/student-signup" element={<StudentSignup />} />
            <Route path="/student-login" element={<StudentLogin />} />
            <Route
              path="/student-dashboard"
              element={
                <StudentProtectedRoute>
                  <StudentDashboard />
                </StudentProtectedRoute>
              }
            />

          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { ThemeProvider } from "./context/ThemeContext";

// import { AuthProvider } from "./context/AuthContext";
// import RoleSelection from "./pages/RoleSelection";
// import AdminLogin from "./pages/AdminLogin";
// import AdminSignup from "./pages/AdminSignin";
// import AdminDashboard from "./pages/AdminDashboard";
// import ProtectedRoute from "./components/ProtectedRoute";

// function App() {
//   return (
//     <ThemeProvider>
//     <AuthProvider>
//       <Router>
//         <Routes>
//           <Route path="/" element={<RoleSelection />} />
//           <Route path="/admin-login" element={<AdminLogin />} />
//           <Route path="/admin-signup" element={<AdminSignup />} />
//           <Route
//             path="/admin-dashboard"
//             element={
//               <ProtectedRoute>
//                 <AdminDashboard />
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
//       </Router>
//     </AuthProvider>
//     </ThemeProvider>
//   );
// }

// export default App;

