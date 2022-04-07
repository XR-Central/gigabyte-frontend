import React from "react";
import "./Section5.css";

function Section5() {
  return (
    <div className="section5_root">
      <div className="section5_container_1">
        <div className="img"></div>
      </div>
      <div className="section5_container_2">
        <>
          <header>Drop up a message</header>
          <text style={{ color: "white" }}>
            Are you looking for inspiration, do you have a question or already a
            great idea? Get in touch with one of our experts for a free
            consultation.
          </text>
        </>
        <div className="input_container">
          <input placeholder="Your Full Name" type={"text"}></input>
          <input placeholder="Your Email Address" type={"text"}></input>
          <input placeholder="Subject" type={"text"}></input>
          <textarea rows={5} placeholder="Message"></textarea>
          <button className="filled-Btn BTN custom-btn">Send Message</button>
        </div>
      </div>
    </div>
  );
}

export default Section5;
