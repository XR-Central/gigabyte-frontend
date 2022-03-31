import React from "react";
import Button from "../../../Components/Button/Button";
import "./Section4.css";
import leftArrow from "../Assets/leftArrow.png";
import rightArrow from "../Assets/rightArrow.png";

function Section4() {
  return (
    <div className="section4_root">
      <header>Check Out Our Merch</header>
      <div id="merch_Container" className="merch_Container">
        <div id="merch" className="merch">
          <div className="merch_child"></div>
        </div>
        <div className="merch">
          <div className="merch_child"></div>
        </div>
        <div className="merch">
          <div className="merch_child"></div>
        </div>
        <div className="merch">
          <div className="merch_child"></div>
        </div>
      </div>
      <div className="mobile-merch-btn-container">
        <button
          onClick={() => {
            document.getElementById("merch_Container").scrollLeft -=
              document.getElementById("merch").clientWidth + 33;
          }}
          className="icon-Btn"
        >
          <img src={leftArrow} />
        </button>
        <button
          onClick={() => {
            document.getElementById("merch_Container").scrollLeft +=
              document.getElementById("merch").clientWidth + 33;
          }}
          className="icon-Btn"
        >
          <img src={rightArrow} />
        </button>
      </div>
      <Button btnText={"Visit Shop"} type="outlined" />
      <header>Brand Partners</header>
      <div className="brand_Container">
        <div className="partner"></div>
        <div className="partner"></div>
        <div className="partner"></div>
      </div>
    </div>
  );
}

export default Section4;
