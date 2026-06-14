import React from "react";
import "./Profile.css";
import useAuth from "../hooks/useAuth";

function Profile() {

    // const {User,logout} = useAuth();
    const {logout,User} = useAuth();
   
  return (
    <>
    {
        User.isLoggedIn && <div className="profile-card">
      <div className="profile-avatar">P</div>

      <div className="profile-info">
        <div><strong>Name: </strong> {User.name}</div>
        <div><strong>Email:</strong> {User.email}</div>
        <div><strong>Role:</strong> {User.role}</div>
      </div>
      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
    }
    </>
    
  );
}

export default Profile;