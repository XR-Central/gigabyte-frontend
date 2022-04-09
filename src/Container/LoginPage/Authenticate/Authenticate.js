import { CircularProgress } from "@mui/material";
import React, { useState } from "react";
import OtpInput from "react-otp-input";
import { useNavigate } from "react-router-dom";
import { authenticateOTP, sendOTP } from "../../../API/API";
import { ADD_USER_INFO } from "../../../redux/actions/userDataAction";
import { store } from "../../../redux/redux";
import "./Authenticate.css";

function Authenticate({
  number,
  setotpresent,
  setisRegistered,
  loading,
  setloading,
}) {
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
        isInputNum={true}
      />
      {error != "" && <text style={{ color: "#CB2626" }}>*{error} </text>}
      <button
        disabled={OTP.length < 6 || loading}
        className="BTN custom-btn"
        onClick={() => {
          setloading(true);
          authenticateOTP("+91" + number, OTP).then((e) => {
            console.log(e);
            if (e.responseCode == "AUTH_SUCCESS_01") {
              const temp = e;
              delete e["responseCode"];
              delete e["message"];
              store.dispatch(ADD_USER_INFO(temp));
              navigate("/avatar");
            } else if (e.responseCode == "WARNING_101") {
              setisRegistered(false);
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
          "Continue"
        )}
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
