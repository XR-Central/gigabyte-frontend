import React, { useState } from "react";
import Authenticate from "./Authenticate/Authenticate";
import Login from "./Login/Login";
import "./LoginPage.css";
import UserDetails from "./UserDetails/UserDetails";

function LoginPage() {
  const [otpsent, setotpresent] = useState(false);
  const [number, setnumber] = useState(false);
  return (
    <div className="login_container">
      <div className="login_Box">
        <div className="login_data_container">
          {!otpsent && (
            <Login setnumber={setnumber} setotpresent={setotpresent} />
          )}
          {otpsent && (
            <>
              <Authenticate number={number} />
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
