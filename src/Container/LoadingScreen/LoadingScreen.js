import React from "react";
import "./LoadingScreen.css";
import Logo from "../assets/metaqubeLogo.png";

function LoadingScreen() {
  return (
    <div className="loading_root">
      <div className="inner">
        <img src={Logo} />
      </div>
      <text>Preparing Your Environment</text>
    </div>
  );
}

export default LoadingScreen;
