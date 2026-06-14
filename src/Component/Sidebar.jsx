import React, { useState } from "react";
import "./Sidebar.css";
import useAuth from "../hooks/useAuth";


function Sidebar() {
  const {User} = useAuth();
  
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
     {
      User.isLoggedIn &&

       <div className={`sidebar ${isOpen ? "open" : "close"}`}>
      <button
        className="toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      <div className="menu-item">
        {isOpen && <span>Dashboard</span>}
      </div>

      <div className="menu-item">
        {isOpen && <span>Profile</span>}
      </div>

      <div className="menu-item">
        {isOpen && <span>Setting</span>}
      </div>

      <div className="menu-item role">
        {isOpen && <span>Role: {User.role}</span>}
      </div>
    </div>
    }
    </>
   
  );
}

export default Sidebar;