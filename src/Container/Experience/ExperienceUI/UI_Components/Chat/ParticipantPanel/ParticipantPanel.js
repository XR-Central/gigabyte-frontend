import { Avatar } from "@mui/material";
import React from "react";
import camIcon from "../../../assets/videoOff.png";
import micIcon from "../../../assets/micOff.png";
import kickIcon from "../../../assets/Exit.png";
import "./ParticipantPanel.css";

function ParticipantPanel() {
  return (
    <>
      <div className="participant_container">
        <div className="name_Container">
          <Avatar>A</Avatar>
          <text>Anshul</text>
        </div>
        <div className="controls_container">
          <button>
            <img style={{ width: "80%" }} src={camIcon} />
          </button>
          <button>
            <img style={{ width: "80%" }} src={micIcon} />
          </button>
          <button>
            <img style={{ width: "80%" }} src={kickIcon} />
          </button>
        </div>
      </div>
      <div className="participant_container">
        <div className="name_Container">
          <Avatar>S</Avatar>
          <text>Surender</text>
        </div>
        <div className="controls_container">
          <button>
            <img style={{ width: "80%" }} src={camIcon} />
          </button>
          <button>
            <img style={{ width: "80%" }} src={micIcon} />
          </button>
          <button>
            <img style={{ width: "80%" }} src={kickIcon} />
          </button>
        </div>
      </div>
    </>
  );
}

export default ParticipantPanel;
