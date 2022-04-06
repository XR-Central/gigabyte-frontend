import React from "react";
import videoLogo from "../../assets/videoIcon.png";
import emojiLogo from "../../assets/Emoji.png";
import MessageLogo from "../../assets/Message.png";
import Mic from "../../assets/Mic.png";
import Exit from "../../assets/Exit.png";
import Options from "../../assets/options.png";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import videoOff from "../../assets/videoOff.png";
import micOff from "../../assets/micOff.png";
import {
  toggleAudio,
  toggleVideo,
} from "../../../../../Agora/AgoraVideoService/agoraVideoService";
import "./Bar.css";

function Bar({ audioMuted, videoMuted, setopenChat, openChat }) {
  return (
    <div className="button_container">
      <div className="mid_container">
        <button
          className="exp_BTN"
          onClick={() => {
            toggleVideo();
          }}
          style={{
            backgroundColor: videoMuted ? "white" : "#0156E1",
          }}
        >
          {
            <img
              style={{ width: "18px" }}
              src={videoMuted ? videoOff : videoLogo}
            />
          }
        </button>
        <button className="exp_BTN">
          {<img style={{ width: "18px" }} src={emojiLogo} />}
        </button>
        <button
          className="exp_BTN"
          style={{
            backgroundColor: audioMuted ? "white" : "#0156E1",
          }}
          onClick={() => {
            toggleAudio();
          }}
        >
          {<img style={{ width: "18px" }} src={audioMuted ? micOff : Mic} />}
        </button>
        <button
          className="exp_BTN"
          onClick={() => {
            setopenChat(!openChat);
          }}
        >
          {<img style={{ width: "18px" }} src={MessageLogo} />}
        </button>
      </div>
      <div className="right_container">
        <button className="exp_BTN">
          {<img style={{ width: "18px" }} src={Exit} />}
        </button>
        <button className="exp_BTN">
          {<InfoOutlinedIcon fontSize="large" style={{ width: "18px" }} />}
        </button>
        <button className="exp_BTN">
          {<img style={{ width: "18px" }} src={Options} />}
        </button>
      </div>
    </div>
  );
}

export default Bar;
