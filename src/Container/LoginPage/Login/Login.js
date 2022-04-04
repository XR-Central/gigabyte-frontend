import React from "react";
import "./Login.css";

function Login({ setnumber, setotpresent }) {
  return (
    <>
      <header>Enter your mobile number</header>
      <text>
        <span>We‘ll send you a</span>
        <span style={{ color: "black", fontWeight: "bold" }}>
          {" "}
          6 digit Code
        </span>
        <span> on your mobile number for verification</span>
      </text>
      <div className="input_Holder">
        <div>+91</div>
        <input
          placeholder=""
          onChange={(e) => {
            setnumber(e.target.value);
          }}
        />
      </div>
      <button
        className="BTN custom-btn"
        onClick={() => {
          setotpresent(true);
        }}
      >
        Send OTP
      </button>
    </>
  );
}

export default Login;
