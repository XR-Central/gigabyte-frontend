import React from "react";
import Button from "../../../Components/Button/Button";
import "./Section1.css";

function Section1() {
  return (
    <>
      <div className="section1-container">
        <h1 className="header1">Welcome to the</h1>
        <h1 className="header2">
          <div>Lucknow Super Giants</div>
          <div>X</div>
          <div>Gigabyte Experience</div>
        </h1>
        <Button
          btnText={"Lets Begin"}
          type={"filled"}
          disableonMobile={false}
        />
      </div>
    </>
  );
}

export default Section1;
