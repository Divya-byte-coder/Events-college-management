import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "./AdminLogin.css";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      // Save token in localStorage
      localStorage.setItem("token", res.data.token);

      // Save user info in context
      login({
        username: formData.username,
        role: res.data.role
      });

      alert("Login Successful");

      // Redirect to dashboard
      navigate("/admin-dashboard");

    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Admin Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>
          First time user?{" "}
          <span onClick={() => navigate("/admin-signup")} className="link">
            Signup here
          </span>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
// import React, { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";
// import "./AdminLogin.css";

// const AdminLogin = () => {
//   const navigate = useNavigate();
//   const { login } = useContext(AuthContext);

//   const [formData, setFormData] = useState({
//     username: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const savedAdmin = JSON.parse(localStorage.getItem("adminUser"));

//     if (!savedAdmin) {
//       alert("No admin found. Please signup first.");
//       navigate("/admin-signup");
//       return;
//     }

//     if (
//       formData.username === savedAdmin.username &&
//       formData.password === savedAdmin.password
//     ) {
//       login({ username: formData.username, role: "admin" });
//       navigate("/admin-dashboard");
//     } else {
//       alert("Invalid Username or Password");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2>Admin Login</h2>

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="username"
//             placeholder="Enter Username"
//             value={formData.username}
//             onChange={handleChange}
//             required
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Enter Password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//           />

//           <button type="submit">Login</button>
//         </form>

//         <p>
//           First time user?{" "}
//           <span onClick={() => navigate("/admin-signup")} className="link">
//             Signup here
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default AdminLogin;
