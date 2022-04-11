import { CircularProgress } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateData } from "../../../API/API";
import { ADD_USER_INFO } from "../../../redux/actions/userDataAction";
import { store } from "../../../redux/redux";
import "./UserDetails.css";
import validator from "validator";

function UserDetails({ number, loading, setloading }) {
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [email, setemail] = useState("");
  const [city, setcity] = useState("");
  const navigate = useNavigate();
  const [invalidMail, setinvalidMail] = useState(false);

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
        {invalidMail && <label style={{ color: "red" }}>*Invalid Mail</label>}
        <input
          placeholder="Your Email Address"
          onChange={(e) => {
            const email = e.target.value;
            setinvalidMail(!validator.isEmail(email));
            setemail(email);
          }}
        />
        <input
          placeholder="City"
          onChange={(e) => {
            setcity(e.target.value);
          }}
        />
        <button
          className="custom-btn BTN"
          disabled={
            firstname == "" ||
            lastname == "" ||
            city == "" ||
            email == "" ||
            loading ||
            invalidMail
          }
          onClick={() => {
            setloading(true);
            updateData(firstname, lastname, email, city, "+91" + number)
              .then((e) => {
                store.dispatch(ADD_USER_INFO(e));
                navigate("/avatar");
                setloading(false);
              })
              .catch((e) => {
                console.log(e);
                setloading(false);
              });
          }}
        >
          {loading ? (
            <CircularProgress size={18} style={{ color: "white" }} />
          ) : (
            " Enter Metaverse"
          )}
        </button>
      </div>
    </>
  );
}

export default UserDetails;
