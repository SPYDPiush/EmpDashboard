import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useRef } from 'react';
import "./Login.css";
import useAuth from '../hooks/useAuth';

function Login() {

    const {login} = useAuth();
    const emailVal = useRef(null);
    const passVal = useRef(null);
    const [loginDetails,setLoginDetails] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(emailVal.current.value == ""){
          alert("Please! Enter Email ID");
          return 
        }
        else if(passVal.current.value == ""){
          alert("Please! Enter Password")
          return 
        }
        const email = emailVal.current.value;
        const password = passVal.current.vaue;

        setLoginDetails(prev => [...prev,{email,password}]);
        login();

    }

    useEffect(() => {
        console.log(loginDetails)
    },[loginDetails]);
  return (
  <div className="login-container">
    <h2>Welcome Context Learning Page</h2>
    <p>Login Page</p>

    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Your Email id"
        ref={emailVal}
      />
      <input
        type="password"
        placeholder="Enter your password"
        ref={passVal}
      />
      <button type="submit">Login In</button>
    </form>
  </div>
);
}

export default Login
