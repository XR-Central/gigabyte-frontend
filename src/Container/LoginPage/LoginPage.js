import React, { useState } from "react";
import "./LoginPage.css";

function LoginPage() {
  const [otpsent, setotpsent] = useState(false);
  const [number, setnumber] = useState(false);
  return (
    <div className="login_container">
      <div className="login_Box">
        <div className="login_data_container">
          {!otpsent && (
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
                  setotpsent(true);
                }}
              >
                Send OTP
              </button>
            </>
          )}
          {otpsent && (
            <>
              {" "}
              <header>Verify using OTP</header>
              <text>
                <span>Enter</span>
                <span style={{ color: "black", fontWeight: "bold" }}>
                  {" "}
                  6 digit OTP
                </span>
                <span> we sent on {number}</span>
              </text>
              <div className="otp_input">
                <input
                  className={"otpinput_field"}
                  maxLength={1}
                  placeholder="0"
                />
                <input
                  className={"otpinput_field"}
                  maxLength={1}
                  placeholder="0"
                />
                <input
                  className={"otpinput_field"}
                  maxLength={1}
                  placeholder="0"
                />
                <input
                  className={"otpinput_field"}
                  maxLength={1}
                  placeholder="0"
                />
                <input
                  className={"otpinput_field"}
                  maxLength={1}
                  placeholder="0"
                />
                <input
                  className={"otpinput_field"}
                  maxLength={1}
                  placeholder="0"
                />
              </div>
              <button className="BTN custom-btn">Continue</button>
              <div className="ResendOTP">Resend OTP</div>
            </>
          )}
        </div>
      </div>
      <img className="bottom_logo" />
    </div>
  );
}

export default LoginPage;
