import React from "react";
import "./Dashboard.css";
import useAuth from "../hooks/useAuth";
import Login from "./Login";

function Dashboard() {
  const {User,plusCount,minusCount,count} = useAuth();

  return (
    <>
    {
      User.isLoggedIn ? <div className="dashboard">
      <div className="dashboard-card">
        <h1>Hello, {User.name}</h1>
        <p>You Logged-In as {User.role}</p>
      </div>
      <div>
        Count: {count}
      </div>
      <div><button onClick={plusCount}>+</button></div>
    <div><button onClick={minusCount}>-</button></div>
    </div> :
    <Login />
    }
    </>
  );
}

export default Dashboard;