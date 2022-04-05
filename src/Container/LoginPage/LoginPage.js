import React, { useState } from "react";
import Authenticate from "./Authenticate/Authenticate";
import Login from "./Login/Login";
import "./LoginPage.css";

function LoginPage() {
  const [otpsent, setotpresent] = useState(false);
  const [number, setnumber] = useState(false);
  return (
    <div className="login_container">
      <div className="login_Box">
        <div className="login_data_container">
          {!otpsent && (
            <Login
              number={number}
              setnumber={setnumber}
              setotpresent={setotpresent}
            />
          )}
          {otpsent && (
            <>
              <Authenticate setotpresent={setotpresent} number={number} />
            </>
          )}
          <img className="bottom_logo" />
          {/* <UserDetails /> */}
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
