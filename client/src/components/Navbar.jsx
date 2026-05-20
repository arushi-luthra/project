import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("teamflow_user") || "{}");

  function logout() {
    localStorage.removeItem("teamflow_token");
    localStorage.removeItem("teamflow_user");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="brand">TeamFlow</div>
      <div className="navlinks">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/tasks">Tasks</Link>
        <span className="pill">{user.role}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
