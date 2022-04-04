import React, { useState } from "react";
import Authenticate from "./Authenticate";
import Login from "./Login";
import "./LoginPage.css";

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
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
