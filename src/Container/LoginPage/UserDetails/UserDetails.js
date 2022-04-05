import React from "react";
import "./UserDetails.css";

function UserDetails() {
  return (
    <>
      <div className="user_input_Holder">
        <input placeholder="First Name" />
        <input placeholder="Last Name" />
        <input placeholder="Your Email Address" />
        <input placeholder="City" />
        <button className="custom-user-btn BTN">Enter Metaverse</button>
      </div>
    </>
  );
}

export default UserDetails;
