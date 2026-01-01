import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SplashPage() {
  const [opened, setOpened] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const navigate = useNavigate();

  function authenticate() {
    setOpened(true);
    setTimeout(() => {
      setShowOptions(true);
    }, 800);
  }

  function handleAdmin() {
    navigate('/admin-login');
  }

  function handleUser() {
    navigate('/');
  }

  return (
    <div id="splashScreen" style={{ opacity: opened ? 0.95 : 1 }}>
      <div id="secixLogo">SECURIX SERVICE</div>
      <div id="digitalProtection">SCAN • CONNECT • GROW</div>
      
      {!showOptions ? (
        <>
          <div id="authButton" className={opened ? "open" : ""} onClick={authenticate}>
            <i id="lockIcon" className={`fas ${opened ? "fa-lock-open" : "fa-lock"}`}></i>
          </div>
          <div id="authButtonText">{opened ? "ACCESS GRANTED" : "CLICK TO AUTHENTICATE"}</div>
        </>
      ) : (
        <div id="authOptions">
          <button id="adminButton" onClick={handleAdmin} className="auth-option-btn">
            <span className="btn-icon">🔐</span>
            <span className="btn-text">Admin Login</span>
          </button>
          <button id="userButton" onClick={handleUser} className="auth-option-btn">
            <span className="btn-icon">👤</span>
            <span className="btn-text">Continue as User</span>
          </button>
        </div>
      )}
      
      <div id="splashFooter">CYBERSECURITY IS A SHARED RESPONSIBILITY</div>
    </div>
  );
}
