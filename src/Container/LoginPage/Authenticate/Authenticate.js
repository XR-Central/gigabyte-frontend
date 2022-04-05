import React, { useState } from "react";
import OtpInput from "react-otp-input";
import { useNavigate } from "react-router-dom";
import { authenticateOTP, sendOTP } from "../../../API/API";
import { ADD_USER_INFO } from "../../../redux/actions/userDataAction";
import { store } from "../../../redux/redux";
import "./Authenticate.css";

function Authenticate({ number, setotpresent }) {
  const navigate = useNavigate();
  const [OTP, setOTP] = useState("");
  const [error, seterror] = useState("");
  const handleChange = (otp) => setOTP(otp);
  return (
    <>
      <header>Verify using OTP</header>
      <text>
        <span>Enter</span>
        <span style={{ color: "black", fontWeight: "bold" }}> 6 digit OTP</span>
        <span> we sent on {number}</span>
      </text>
      <OtpInput
        value={OTP}
        onChange={handleChange}
        numInputs={6}
        separator={" "}
        inputStyle={{ color: "#CACAD1" }}
        className="otp_input"
        containerStyle={{ gap: "1em" }}
      />
      {/* <div className="otp_input">
        <input
          className={"otpinput_field"}
          onChange={(e) => {
            setOTP({ ...OTP, 0: e.target.value });
          }}
          maxLength={1}
          placeholder="0"
        />
        <input
          className={"otpinput_field"}
          maxLength={1}
          onChange={(e) => {
            setOTP({ ...OTP, 1: e.target.value });
          }}
          placeholder="0"
        />
        <input
          className={"otpinput_field"}
          maxLength={1}
          onChange={(e) => {
            setOTP({ ...OTP, 2: e.target.value });
          }}
          placeholder="0"
        />
        <input
          className={"otpinput_field"}
          maxLength={1}
          onChange={(e) => {
            setOTP({ ...OTP, 3: e.target.value });
          }}
          placeholder="0"
        />
        <input
          className={"otpinput_field"}
          maxLength={1}
          onChange={(e) => {
            setOTP({ ...OTP, 4: e.target.value });
          }}
          placeholder="0"
        />
        <input
          className={"otpinput_field"}
          maxLength={1}
          onChange={(e) => {
            setOTP({ ...OTP, 5: e.target.value });
          }}
          placeholder="0"
        />
      </div> */}
      {error != "" && <text style={{ color: "#CB2626" }}>*{error} </text>}
      <button
        className="BTN custom-btn"
        onClick={() => {
          console.log(OTP);
          authenticateOTP("+91" + number, OTP).then((e) => {
            if (e.responseCode == "AUTH_SUCCESS_01") {
              const temp = e;
              delete e["responseCode"];
              delete e["message"];
              store.dispatch(ADD_USER_INFO(temp));
              navigate("/avatar");
            } else {
              seterror(e.message);
            }
          });
        }}
      >
        Continue
      </button>
      <div
        className="ResendOTP"
        onClick={() => {
          sendOTP("+91" + number).then((e) => {
            if (e.responseCode == "OTP_SUCCESS_01") {
              alert(e.message);
              setotpresent(true);
            }
            setOTP("");
          });
        }}
      >
        Resend OTP
      </div>
    </>
  );
}

export default Authenticate;
