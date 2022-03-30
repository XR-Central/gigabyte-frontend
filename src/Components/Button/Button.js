import React from "react";
import "./Button.css";
function Button({ btnText, type, style, disableonMobile = false }) {
  return (
    <button
      style={{ ...style }}
      data-disableonmobile={disableonMobile}
      className={type == "filled" ? "filled-Btn BTN" : "outlined-Btn BTN"}
    >
      {btnText}
    </button>
  );
}

export default Button;
