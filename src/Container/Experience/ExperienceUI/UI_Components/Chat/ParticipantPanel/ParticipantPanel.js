import { Avatar } from "@mui/material";
import React from "react";
import camIcon from "../../../assets/videoIcon.png";
import micIcon from "../../../assets/Mic.png";
import kickIcon from "../../../assets/Exit.png";

function ParticipantPanel() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1em" }}>
      <Avatar>A</Avatar>
      <text>Surender</text>
      <button>
        <img src={camIcon} />
      </button>
      <button>
        <img src={micIcon} />
      </button>
      <button>
        <img src={kickIcon} />
      </button>
    </div>
  );
}

export default ParticipantPanel;
