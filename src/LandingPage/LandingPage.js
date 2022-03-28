import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authenticateOTP, sendOTP } from "../API/API";
import { ADD_USER_INFO } from "../redux/actions/userDataAction";
import { store } from "../redux/redux";

function LandingPage() {
  const [number, setnumber] = useState("");
  const [OTP, setOTP] = useState("");
  const navigate = useNavigate();
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div>
        <input
          placeholder="Phone"
          onChange={(e) => {
            setnumber(e.target.value);
          }}
        />
        <button
          onClick={() => {
            sendOTP("+91" + number).then((e) => {
              if (e.responseCode == "OTP_SUCCESS_01") {
                alert(e.message);
              }
            });
          }}
        >
          Send OTP
        </button>
      </div>
      <div>
        <input
          placeholder="OTP"
          onChange={(e) => {
            setOTP(e.target.value);
          }}
        />
        <button
          onClick={() => {
            authenticateOTP("+91" + number, OTP).then((e) => {
              if (e.responseCode == "AUTH_SUCCESS_01") {
                const temp = e;
                delete e["responseCode"];
                delete e["message"];
                store.dispatch(ADD_USER_INFO(temp));
                navigate("/experience");
              }
            });
          }}
        >
          submit
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
