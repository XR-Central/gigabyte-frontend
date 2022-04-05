import React, { useState } from "react";

import "./LandingPage.css";
import Section1 from "./Section1/Section1";
import Section2 from "./Section2/Section2";
import Section3 from "./Section3/Section3";
import Section4 from "./Section4/Section4";
import Section5 from "./Section5/Section5";
import FooterComponent from "./Footer/Footer";

function LandingPage() {
  return (
    <div className="root">
      <div className="navBar-Container">
        <img />
        <button style={{ marginRight: "4%", width: "284px" }} className="BTN">
          Get in touch
        </button>
      </div>
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <FooterComponent />
    </div>
  );
}

export default LandingPage;
