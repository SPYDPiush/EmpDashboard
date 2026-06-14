import React from "react";
import "./Header.css";
import useAuth from "../hooks/useAuth";

function Header() {
  const theme = "light";

  const {User,logout} = useAuth();


  return (
    <div className="header">
      <div className="logo">Welcome {User.isLoggedIn ? User.name : "Guest User"}</div>

      <div className="nav-links">
        <div>Home</div>
        <div>About</div>
        <div>Contact</div>
      </div>

      <div className="header-icons">
        <div className="theme-icon">
          {theme === "light" ? "☀️" : "🌙"}
        </div>

        <div className="profile-icon">
          { User.isLoggedIn ? User.name.charAt(0) : "G"}
        </div>
      </div>
    </div>
  );
}

export default Header;