import React, { useState } from "react";
import { updateData } from "../../../API/API";
import "./UserDetails.css";

function UserDetails({ number }) {
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [email, setemail] = useState("");
  const [city, setcity] = useState("");

  return (
    <>
      <div className="user_input_Holder">
        <input
          placeholder="First Name"
          onChange={(e) => {
            setfirstname(e.target.value);
          }}
        />
        <input
          placeholder="Last Name"
          onChange={(e) => {
            setlastname(e.target.value);
          }}
        />
        <input
          placeholder="Your Email Address"
          onChange={(e) => {
            setemail(e.target.value);
          }}
        />
        <input
          placeholder="City"
          onChange={(e) => {
            setcity(e.target.value);
          }}
        />
        <button
          className="custom-user-btn BTN"
          onClick={() => {
            updateData(firstname, lastname, email, city, number).then((e) => {
              console.log(e);
            });
          }}
        >
          Enter Metaverse
        </button>
      </div>
    </>
  );
}

export default UserDetails;
