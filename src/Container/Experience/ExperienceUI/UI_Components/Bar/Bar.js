import React, { useState } from "react";
import videoLogo from "../../assets/videoIcon.png";
import emojiLogo from "../../assets/Emoji.png";
import MessageLogo from "../../assets/Message.png";
import Mic from "../../assets/Mic.png";
import Exit from "../../assets/Exit.png";
import videoOff from "../../assets/videoOff.png";
import micOff from "../../assets/micOff.png";
import shareLogo from "../../assets/shareIcon.png";
import emojiselectedLogo from "../../assets/emojiSelected.png";
import camera from "../../assets/camera.png";
import zone from "../../assets/zone.png";
import zoneSelect from "../../assets/zoneSelect.png";
import messageSelect from "../../assets/messageSelect.png";

import {
  toggleAudio,
  toggleVideo,
} from "../../../../../Agora/AgoraVideoService/agoraVideoService";
import "./Bar.css";
import { List, ListItem } from "@mui/material";
import Share from "../Share/Share";
import selectShare from "../../assets/shareSelect.png";
import { landingUrl } from "../../../../../constants/constants";

const Emoji = () => {
  return (
    <List style={{ padding: 0 }}>
      <ListItem button>Emoji 5</ListItem>
      <ListItem button>Emoji 4</ListItem>
      <ListItem button>Emoji 3</ListItem>
      <ListItem button>Emoji 2</ListItem>
      <ListItem button>Emoji 1</ListItem>
    </List>
  );
};

const Zones = () => {
  return (
    <List style={{ padding: 0 }}>
      <ListItem button>Fan Zone</ListItem>
      <ListItem button>Experience Lounge</ListItem>
      <ListItem button>Stadium</ListItem>
    </List>
  );
};
const reactions = [
  {
    name: "Victory",
    anim: "victory ",
  },
  {
    name: "Dance",
    anim: "twerk",
  },
  {
    name: "Hiphop",
    anim: "hip hop",
  },
  {
    name: "Jumping jacks",
    anim: "jumping jacks",
  },
  {
    name: "Reaction",
    anim: "reaction",
  },
  {
    name: "Clap",
    anim: "clapping",
  },
  {
    name: "Taunt",
    anim: "taunt ",
  },
];

function Bar({
  audioMuted,
  videoMuted,
  setopenChat,
  openChat,
  setcontent,
  setwidth,
  handleClick,
  setisBottom,
  target,
  setmodalContent,
  setopenModal,
  setmodalWidth,
  modalOpen,
  startAnim,
  switchZone,
  setdisplayMessages,
}) {
  const [shareOpen, setshareOpen] = useState(false);

  const Emoji = () => {
    return (
      <List style={{ padding: 0 }}>
        {reactions.map((e) => (
          <ListItem
            button
            onClick={() => {
              startAnim(e.anim);
            }}
          >
            {e.name}
          </ListItem>
        ))}
      </List>
    );
  };

  const Zones = () => {
    return (
      <List style={{ padding: 0 }}>
        <ListItem
          button
          onClick={(e) => {
            switchZone(e.target.innerText, setdisplayMessages);
          }}
        >
          Fan Zone
        </ListItem>
        <ListItem
          button
          onClick={(e) => {
            switchZone(e.target.innerText, setdisplayMessages);
          }}
        >
          Experience Lounge
        </ListItem>
        <ListItem
          button
          onClick={(e) => {
            switchZone(e.target.innerText, setdisplayMessages);
          }}
        >
          Stadium
        </ListItem>
      </List>
    );
  };
  return (
    <div>
      <div className="left_container">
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
      </div>
      <div className="right_container">
        <button
          className="exp_BTN"
          onClick={() => {
            setopenChat(!openChat);
          }}
        >
          {<img style={{ width: "18px" }} src={camera} />}
        </button>
        <button
          id="Zone"
          style={{ backgroundColor: target == "Zone" ? "#0156E1" : "white" }}
          className="exp_BTN"
          onClick={(e) => {
            handleClick(e);
            setcontent(Zones);
            setwidth("6em");
            setisBottom(true);
          }}
        >
          {
            <img
              id="Zone"
              style={{ width: "18px" }}
              src={target == "Zone" ? zoneSelect : zone}
            />
          }
        </button>

        <button
          id="Emoji"
          style={{ backgroundColor: target == "Emoji" ? "#0156E1" : "white" }}
          className="exp_BTN"
          onClick={(e) => {
            handleClick(e);
            setcontent(Emoji);
            setwidth("6em");
            setisBottom(true);
          }}
        >
          {
            <img
              id="Emoji"
              style={{ width: "18px" }}
              src={target == "Emoji" ? emojiselectedLogo : emojiLogo}
            />
          }
        </button>
        <button
          className="exp_BTN"
          onClick={() => {
            setopenChat(!openChat);
          }}
          style={{ backgroundColor: openChat ? "#0156E1" : "white" }}
        >
          {
            <img
              style={{ width: "18px" }}
              src={openChat ? messageSelect : MessageLogo}
            />
          }
        </button>
        <button
          className="exp_BTN"
          style={{
            backgroundColor: modalOpen && shareOpen ? "#0156E1" : "white",
          }}
          onClick={() => {
            setmodalWidth("xs");
            setmodalContent(
              <Share
                onClose={() => {
                  setopenModal(false);
                  setshareOpen(false);
                }}
              />
            );
            setopenModal(true);
            setshareOpen(true);
          }}
        >
          {
            <img
              style={{ width: "18px" }}
              src={modalOpen && shareOpen ? selectShare : shareLogo}
            />
          }
        </button>
        <button
          className="exp_BTN"
          onClick={() => {
            window.location.href = landingUrl;
          }}
          style={{ backgroundColor: "red" }}
        >
          {<img style={{ width: "18px" }} src={Exit} />}
        </button>
      </div>
    </div>
  );
}

export default Bar;
