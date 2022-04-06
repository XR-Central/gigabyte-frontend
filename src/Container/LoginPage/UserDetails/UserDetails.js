import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateData } from "../../../API/API";
import { ADD_USER_INFO } from "../../../redux/actions/userDataAction";
import { store } from "../../../redux/redux";
import "./UserDetails.css";

function UserDetails({ number }) {
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [email, setemail] = useState("");
  const [city, setcity] = useState("");
  const navigate = useNavigate();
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
            updateData(firstname, lastname, email, city, "+91" + number)
              .then((e) => {
                store.dispatch(ADD_USER_INFO(e));
                navigate("/avatar");
              })
              .catch((e) => {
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
