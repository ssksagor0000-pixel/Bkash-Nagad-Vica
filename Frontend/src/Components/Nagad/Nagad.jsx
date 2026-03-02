import React from "react";
import "./Nagad.css";

const Nagad = () => {
  return (
    <div className="nagad-container">
      <div className="nagad-left">
        <div className="left-content">
          <h3>Welcome to</h3>
          <h1 className="logo">নগদ</h1>
          <p className="award">
            With the love of crores of people Nagad won <br />
            Most Emerging Brand of Bangladesh 2026
          </p>
          <p className="dev">Developed by Digicon Technologies PLC</p>
        </div>
      </div>

      <div className="nagad-right">
        <div className="login-box">
          <h2>Log in</h2>
          <p className="subtitle">
            Please fill in your credentials to login.
          </p>

          <input type="text" placeholder="EMP123456" />
          <input type="password" placeholder="Password" />

          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember Me</label>
          </div>

          <button>Log In</button>

          <small>*Do not share your login credentials with anyone</small>
        </div>
      </div>
    </div>
  );
};

export default Nagad;