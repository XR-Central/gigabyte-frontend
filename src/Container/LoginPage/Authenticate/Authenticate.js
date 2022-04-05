import React from "react";
import { useNavigate } from "react-router-dom";
import "./Authenticate.css";

function Authenticate({ number }) {
  const navigate = useNavigate();
  return (
    <>
      <header>Verify using OTP</header>
      <text>
        <span>Enter</span>
        <span style={{ color: "black", fontWeight: "bold" }}> 6 digit OTP</span>
        <span> we sent on {number}</span>
      </text>
      <div className="otp_input">
        <input className={"otpinput_field"} maxLength={1} placeholder="0" />
        <input className={"otpinput_field"} maxLength={1} placeholder="0" />
        <input className={"otpinput_field"} maxLength={1} placeholder="0" />
        <input className={"otpinput_field"} maxLength={1} placeholder="0" />
        <input className={"otpinput_field"} maxLength={1} placeholder="0" />
        <input className={"otpinput_field"} maxLength={1} placeholder="0" />
      </div>
      <button
        className="BTN custom-btn"
        onClick={() => {
          navigate("/avatar");
        }}
      >
        Continue
      </button>
      <div className="ResendOTP">Resend OTP</div>
    </>
  );
}

export default Authenticate;
