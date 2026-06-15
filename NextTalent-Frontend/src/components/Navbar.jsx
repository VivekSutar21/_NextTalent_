import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="logo-mark">NT</span>
          NextTalent
        </Link>
        <div className="navbar-links">
          {role !== "RECRUITER" && (
            <NavLink to="/jobs" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              Jobs
            </NavLink>
          )}

          {isAuthenticated && role === "CANDIDATE" && (
            <>
              <NavLink to="/profile" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                My Profile
              </NavLink>
              <NavLink to="/my-applications" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                My Applications
              </NavLink>
            </>
          )}

          {isAuthenticated && role === "RECRUITER" && (
            <>
              <NavLink to="/recruiter/dashboard" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                Dashboard
              </NavLink>
              <NavLink to="/recruiter/post-job" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                Post a Job
              </NavLink>
            </>
          )}

          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                Login
              </NavLink>
              <Link to="/register" className="btn btn-primary btn-sm">
                Sign up
              </Link>
            </>
          ) : (
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}