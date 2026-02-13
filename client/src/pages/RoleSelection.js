import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "../index.css";

const RoleSelection = () => {
  const navigate = useNavigate();
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <div className="role-container">
      <div className="role-card">
        <h1>College Event Management System</h1>
        <p>Select Your Role</p>

        <div className="button-group">
          <button
            className="role-btn"
            onClick={() => navigate("/admin-login")}
          >
            Admin
          </button>

          <button
            className="role-btn"
            onClick={() => navigate("/student-login")}
          >
            Student
          </button>
        </div>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>
      </div>
    </div>
  );
};

export default RoleSelection;
