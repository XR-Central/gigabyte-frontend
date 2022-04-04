import React from "react";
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
import Body from "./assets/Body.png";

export default function Avatar() {
  return (
    <div className="Avatar_container">
      <div className="Avatar_Box">
        <div className="customiser">
          <header>UserName</header>
          <div className="Render_Container">
            <div style={{ display: "flex" }}>
              <button className="change_btn">
                <img src={lefttBTN} />
              </button>
            </div>

            <div id="model_Render">
              <img style={{ margin: "auto" }} src={Body} />
            </div>
            <div style={{ display: "flex" }}>
              <button className="change_btn">
                <img src={rightBTN} />
              </button>
            </div>
          </div>
          <Circle
            colors={["black", "red", "#ff00ff"]}
            className="color-picker"
          />
          <div className="property_Holder">
            <button>
              <img src={Gender} />
            </button>
            <button>
              <img src={Glasses} />
            </button>
            <button>
              <img src={Hair} />
            </button>
            <button>
              <img src={Moustache} />
            </button>
            <button>
              <img src={Tshirt} />
            </button>
            <button>
              <img src={Trousers} />
            </button>
          </div>
          <button className="BTN customiser-btn">Proceed</button>
          <img className="bottom_logo" />
        </div>
      </div>
    </div>
  );
}
