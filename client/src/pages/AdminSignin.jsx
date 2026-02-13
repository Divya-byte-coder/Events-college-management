import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminSignin.css";

const AdminSignup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check password match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          username: formData.username,
          password: formData.password,
          role: "admin"
        }
      );

      alert(res.data.message || "Signup Successful");

      navigate("/admin-login");

    } catch (error) {
      alert(error.response?.data?.message || "Signup Failed");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Admin Signup</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Create Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">Signup</button>
        </form>

        <p>
          Already registered?{" "}
          <span onClick={() => navigate("/admin-login")} className="link">
            Login here
          </span>
        </p>
      </div>
    </div>
  );
};

export default AdminSignup;
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./AdminSignin.css";

// const AdminSignup = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     confirmPassword: ""
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }

//     localStorage.setItem(
//       "adminUser",
//       JSON.stringify({
//         username: formData.username,
//         password: formData.password
//       })
//     );

//     alert("Admin Registered Successfully! Please Login.");
//     navigate("/admin-login");
//   };

//   return (
//     <div className="signup-container">
//       <div className="signup-card">
//         <h2>Admin Signup</h2>

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="username"
//             placeholder="Create Username"
//             value={formData.username}
//             onChange={handleChange}
//             required
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Create Password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//           />

//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="Confirm Password"
//             value={formData.confirmPassword}
//             onChange={handleChange}
//             required
//           />

//           <button type="submit">Signup</button>
//         </form>

//         <p>
//           Already registered?{" "}
//           <span onClick={() => navigate("/admin-login")} className="link">
//             Login here
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default AdminSignup;
