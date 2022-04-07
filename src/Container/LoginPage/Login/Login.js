import { CircularProgress } from "@mui/material";
import React, { useState } from "react";
import { sendOTP } from "../../../API/API";
import "./Login.css";

function Login({ setnumber, setotpresent, number, setloading, loading }) {
  const [error, seterror] = useState("");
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
          type={"number"}
          placeholder=""
          onChange={(e) => {
            setnumber(e.target.value);
          }}
        />
      </div>
      {error != "" && <text style={{ color: "#CB2626" }}>*{error} </text>}
      <button
        disabled={number == "" || loading}
        className="BTN custom-btn"
        onClick={() => {
          setloading(true);
          sendOTP("+91" + number).then((e) => {
            if (e.responseCode == "OTP_SUCCESS_01") {
              setotpresent(true);
            } else {
              seterror(e.message);
            }
            setloading(false);
          });
        }}
      >
        {loading ? (
          <CircularProgress size={18} style={{ color: "white" }} />
        ) : (
          " Send OTP"
        )}
      </button>
    </>
  );
}

export default Login;
