import React, { useEffect, useRef, useState } from "react";
import Circle from "react-color/lib/components/circle/Circle";
import "./Avatar.css";

import Gender from "./assets/Gender.png";
import Glasses from "./assets/Glasses.png";
import Hair from "./assets/Hair.png";
import Moustache from "./assets/Moustache.png";
import Trousers from "./assets/Trousers.png";
import Tshirt from "./assets/Tshirt.png";
import rightBTN from "./assets/rightBTN.png";
import lefttBTN from "./assets/leftBTN.png";
import AvatarCustomiser from "../Experience/AvatarCustomiser";
import { store } from "../../redux/redux";
import { AVATAR_DATA } from "../../redux/actions/avatarAction";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

let indexes = {
  Gender: 0,
  Beard: 0,
  Eyeglass: 0,
  Hair: 0,
  Top: 0,
  Bottom: 0,
  skinColor: "#B87352",
};

const setindexes = (data) => {
  indexes = { ...indexes, ...data };
};
const resetIndexes = () => {
  indexes = {
    Gender: 0,
    Beard: 0,
    Eyeglass: 0,
    Hair: 0,
    Top: 0,
    Bottom: 0,
  };
};
export default function Avatar() {
  const [data, setdata] = useState();
  const [selectedProperty, setselectedProperty] = useState("");
  const ref = useRef();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.UserReducer.userData);

  useEffect(() => {
    fetch("/avatarData.json", {})
      .then((res) => res.json())
      .then((data) => {
        setdata(data);
      });
  }, []);

  const switchProps = (name, index) => {
    ref.current.switchProps(name, index);
  };

  const changeColor = (color) => {
    ref.current.changeSkinColor(color);
  };
  const onNext_Click = () => {
    let index = indexes[selectedProperty];

    if (selectedProperty == "") {
      return;
    }

    const selectedGender = Object.keys(data["Gender"])[indexes["Gender"]];
    const arr = data["Gender"][selectedGender][selectedProperty];
    console.log(arr);
    console.log(selectedProperty);

    index++;
    if (index > arr) {
      index = 0;
    }
    indexes[selectedProperty] = index;

    switchProps(selectedProperty, index);
  };
  const onPrev_Click = () => {
    let index = indexes[selectedProperty];
    if (selectedProperty == "") {
      return;
    }

    const selectedGender = Object.keys(data["Gender"])[indexes["Gender"]];
    const arr = data["Gender"][selectedGender][selectedProperty];
    console.log(arr);
    console.log(selectedProperty);

    index--;
    if (index < 0) {
      index = arr;
    }
    indexes[selectedProperty] = index;

    switchProps(selectedProperty, index);
  };
  return (
    <>
      <div className="Avatar_container">
        <div className="Avatar_Box">
          <div className="customiser">
            <header>{userData.FirstName + " " + userData.LastName}</header>
            <div className="Render_Container">
              <div style={{ display: "flex" }}>
                <button className="change_btn" onClick={onPrev_Click}>
                  <img src={lefttBTN} />
                </button>
              </div>
              <AvatarCustomiser ref={ref} />
              <div style={{ display: "flex" }}>
                <button className="change_btn" onClick={onNext_Click}>
                  <img src={rightBTN} />
                </button>
              </div>
            </div>
            <Circle
              className="color-picker"
              colors={["#8d5524", "	#c68642", "#e0ac69", "#f1c27d", "#ffdbac"]}
              onChange={(e) => {
                indexes["skinColor"] = e.hex;
                changeColor(e.hex);
              }}
            />
            <div className="property_Holder">
              <button
                onClick={() => {
                  setselectedProperty("Gender");
                }}
              >
                <img
                  style={{
                    outline:
                      selectedProperty == "Gender"
                        ? "2px solid #eb5a02"
                        : "none",
                  }}
                  src={Gender}
                />
              </button>
              <button
                onClick={() => {
                  setselectedProperty("Eyeglass");
                }}
              >
                <img
                  style={{
                    outline:
                      selectedProperty == "Eyeglass"
                        ? "2px solid #eb5a02"
                        : "none",
                  }}
                  src={Glasses}
                />
              </button>
              <button
                onClick={() => {
                  setselectedProperty("Hair");
                }}
              >
                <img
                  style={{
                    outline:
                      selectedProperty == "Hair" ? "2px solid #eb5a02" : "none",
                  }}
                  src={Hair}
                />
              </button>
              <button
                onClick={() => {
                  setselectedProperty("Beard");
                }}
              >
                <img
                  style={{
                    outline:
                      selectedProperty == "Beard"
                        ? "2px solid #eb5a02"
                        : "none",
                  }}
                  src={Moustache}
                />
              </button>
              <button
                onClick={() => {
                  setselectedProperty("Top");
                }}
              >
                <img
                  style={{
                    outline:
                      selectedProperty == "Top" ? "2px solid #eb5a02" : "none",
                  }}
                  src={Tshirt}
                />
              </button>
              <button
                onClick={() => {
                  setselectedProperty("Bottom");
                }}
              >
                <img
                  style={{
                    outline:
                      selectedProperty == "Bottom"
                        ? "2px solid #eb5a02"
                        : "none",
                  }}
                  src={Trousers}
                />
              </button>
            </div>
            <button
              className="BTN customiser-btn"
              onClick={() => {
                console.log(indexes);
                store.dispatch(AVATAR_DATA(indexes));
                navigate("/experience");
              }}
            >
              Proceed
            </button>
            <img className="bottom_logo" />
          </div>
        </div>
      </div>
    </>
  );
}
