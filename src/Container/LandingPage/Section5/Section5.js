import React from "react";
import "./Section5.css";
import Button from "../../../Components/Button/Button";

function Section5() {
  return (
    <div className="section5_root">
      <div className="section5_container_1">
        <div className="img"></div>
      </div>
      <div className="section5_container_2">
        <>
          <header>Drop up a message</header>
          <text>
            Are you looking for inspiration, do you have a question or already a
            great idea? Get in touch with one of our experts for a free
            consultation.
          </text>
        </>
        <div className="input_container">
          <input placeholder="Your Full Name" type={"text"}></input>
          <input placeholder="Your Email Address" type={"text"}></input>
          <input placeholder="Select subject" type={"text"}></input>
          <textarea rows={5} placeholder="Message"></textarea>
          <Button
            btnText={"Send Message"}
            style={{
              width: "100%",
              borderRadius: "1em",
              backgroundColor: "#EB5A02",
              color: "white",
            }}
            type="filled"
          ></Button>
        </div>
      </div>
    </div>
  );
}

export default Section5;
