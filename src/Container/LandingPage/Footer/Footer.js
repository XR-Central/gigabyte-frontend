import React from "react";
import "./Footer.css";
import footerLogo from "../Assets/footerLogo.png";
import dicordLogo from "../Assets/discordLogo.png";
import instaLogo from "../Assets/instaLogo.png";
import twitterLogo from "../Assets/twitterLogo.png";
import youtubeLogo from "../Assets/youtubeLogo.png";
import linkedinLogo from "../Assets/linkedinLogo.png";
import sendIcon from "../Assets/sendIcon.png";

function FooterComponent() {
  return (
    <div className="footer_root">
      <div className="root_Container">
        <div className="left_Container">
          <img src={footerLogo} />
          <text>
            MM Tower, Chamber C, 4th Floor, Udyog Vihar, Sector 18, Gurugram,
            Haryana 122002 Phone Number 1800 XXXXX
          </text>
          <div className="logo_Container">
            <img src={linkedinLogo} />
            <img src={twitterLogo} />
            <img src={dicordLogo} />
            <img src={instaLogo} />
            <img src={youtubeLogo} />
          </div>
        </div>
        <div className="right_Container">
          <div className="resource_container">
            <text style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
              Resources
            </text>
            <text>News and Insights</text>
            <text>FAQs</text>
            <text>Community</text>
          </div>
          <div className="resource_container">
            <text style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
              Company
            </text>
            <text>About us</text>
            <text>Contact us</text>
            <text>Careers</text>
          </div>
          <div className="resource_container" style={{ width: "350px" }}>
            <text style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
              Subscribe Us
            </text>
            <text>
              Subscribe for our newsletter to get the latest news in your inbox.
            </text>
            <div className="subscribe_container">
              <input
                placeholder="Info@yourgmail.com"
                type={"text"}
                className="footer_input"
              />
              <button>
                <img src={sendIcon} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FooterComponent;
