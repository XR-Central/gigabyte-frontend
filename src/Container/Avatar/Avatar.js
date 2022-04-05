import React, { useEffect, useState } from "react";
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

let indexes = {
  Gender: 0,
  Beard: 0,
  Glasses: 0,
  Hair: 0,
  Tshirt: 0,
  Trousers: 0,
};

const setindexes = (data) => {
  indexes = { ...indexes, ...data };
};
const resetIndexes = () => {
  indexes = {
    Gender: 0,
    Beard: 0,
    Glasses: 0,
    Hair: 0,
    Tshirt: 0,
    Trousers: 0,
  };
};
export default function Avatar() {
  const [data, setdata] = useState();
  const [selectedProperty, setselectedProperty] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    fetch("/avatarData.json", {})
      .then((res) => res.json())
      .then((data) => {
        setdata(data);
      });
  }, []);

  const onNext_Click = () => {
    let index = indexes[selectedProperty];
    if (selectedProperty == "Gender") {
      resetIndexes();
      if (index < Object.keys(data[selectedProperty]).length - 1) {
        index++;
      } else {
        index = 0;
      }
      setindexes({ ...indexes, [selectedProperty]: index });
    } else {
      if (
        selectedProperty in
        data["Gender"][Object.keys(data.Gender)[indexes["Gender"]]]
      ) {
        const arr =
          data["Gender"][Object.keys(data.Gender)[indexes["Gender"]]][
            selectedProperty
          ];
        if (index < arr.length - 1) {
          index++;
        } else {
          index = 0;
        }
        setindexes({ ...indexes, [selectedProperty]: index });
      }
    }
    console.log(indexes);
  };
  const onPrev_Click = () => {
    let index = indexes[selectedProperty];
    if (selectedProperty == "Gender") {
      resetIndexes();
      if (index > 0) {
        index--;
      } else {
        index = Object.keys(data[selectedProperty]).length - 1;
      }
      setindexes({ ...indexes, [selectedProperty]: index });
    } else {
      if (
        selectedProperty in
        data["Gender"][Object.keys(data.Gender)[indexes["Gender"]]]
      ) {
        const arr =
          data["Gender"][Object.keys(data.Gender)[indexes["Gender"]]][
            selectedProperty
          ];
        if (index > 0) {
          index--;
        } else {
          index = arr.length - 1;
        }
        setindexes({ ...indexes, [selectedProperty]: index });
      }
    }
    console.log(indexes);
  };
  return (
    <>
      <div className="Avatar_container">
        <div className="Avatar_Box">
          <div className="customiser">
            <header>UserName</header>
            <div className="Render_Container">
              <div style={{ display: "flex" }}>
                <button className="change_btn" onClick={onPrev_Click}>
                  <img src={lefttBTN} />
                </button>
              </div>
              <AvatarCustomiser />
              <div style={{ display: "flex" }}>
                <button className="change_btn" onClick={onNext_Click}>
                  <img src={rightBTN} />
                </button>
              </div>
            </div>
            <Circle className="color-picker" />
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
                  setselectedProperty("Glasses");
                }}
              >
                <img
                  style={{
                    outline:
                      selectedProperty == "Glasses"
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
                  setselectedProperty("Tshirt");
                }}
              >
                <img
                  style={{
                    outline:
                      selectedProperty == "Tshirt"
                        ? "2px solid #eb5a02"
                        : "none",
                  }}
                  src={Tshirt}
                />
              </button>
              <button
                onClick={() => {
                  setselectedProperty("Trousers");
                }}
              >
                <img
                  style={{
                    outline:
                      selectedProperty == "Trousers"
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
                store.dispatch(AVATAR_DATA({ ...indexes }));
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
