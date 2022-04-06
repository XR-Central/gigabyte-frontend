import React, { useState } from "react";
import Authenticate from "./Authenticate/Authenticate";
import Login from "./Login/Login";
import "./LoginPage.css";
import UserDetails from "./UserDetails/UserDetails";

function LoginPage() {
  const [otpsent, setotpresent] = useState(false);
  const [number, setnumber] = useState("");
  const [isRegistered, setisRegistered] = useState(true);
  return (
    <div className="login_container">
      <div className="login_Box">
        <div className="login_data_container">
          {!otpsent && isRegistered && (
            <Login
              number={number}
              setnumber={setnumber}
              setotpresent={setotpresent}
            />
          )}
          {otpsent && isRegistered && (
            <>
              <Authenticate
                setisRegistered={setisRegistered}
                setotpresent={setotpresent}
                number={number}
              />
            </>
          )}
          {!isRegistered && <UserDetails number={number} />}
          <img className="bottom_logo" />
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
