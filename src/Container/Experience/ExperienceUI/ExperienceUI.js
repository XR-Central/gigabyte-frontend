import React, { useEffect, useState } from "react";
import { joinChat } from "../../../Agora/AgoraChatService/agoraChat";
import Options from "./assets/options.png";
import { useSelector } from "react-redux";
import { joinCall } from "../../../Agora/AgoraVideoService/agoraVideoService";
import "./ExperienceUI.css";
import Bar from "./UI_Components/Bar/Bar";
import Drawer from "./UI_Components/Chat/Drawer";
import MenuComponent from "../../../Components/Menu/Menu";
import { List, ListItemButton } from "@mui/material";
import optionsSelected from "./assets/optionsSelected.png";
import usersLogo from "./assets/usersLogo.png";
import DialogBox from "../../../Components/DialogBox/DialogBox";
import Tutorial from "./UI_Components/Tutorial/Tutorial";
import camSwitch from "./assets/cameraSwitch.png";

function ExperienceUI({
  startAnim,
  switchZone,
  perspectiveChange,
  setPerspectiveChange,
  switchCam,
  takeSelfie,
}) {
  const VideoReducer = useSelector(
    (state) => state.VideoReducer.localAgoraData
  );

  const [content, setcontent] = useState(null);
  const [isBottom, setisBottom] = useState(false);
  const [width, setwidth] = useState(null);
  const [audioMuted, setaudioMuted] = useState(true);
  const [videoMuted, setvideoMuted] = useState(true);
  const [openChat, setopenChat] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [target, settarget] = useState(null);
  const [openModal, setopenModal] = useState(true);
  const [modalWidth, setmodalWidth] = useState("md");
  const [displayMessages, setdisplayMessages] = useState([]);

  const onClose = () => {
    setopenModal(false);
  };
  const [modalContent, setmodalContent] = useState(
    <Tutorial onClose={onClose} />
  );
  useEffect(() => {
    if (VideoReducer.audioMuted != undefined) {
      setaudioMuted(VideoReducer.audioMuted);
    } else {
      setaudioMuted(true);
    }
    if (VideoReducer.videoMuted != undefined) {
      setvideoMuted(VideoReducer.videoMuted);
    } else {
      setvideoMuted(true);
    }
  }, [VideoReducer]);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    settarget(event.target.id);
  };

  const handleClose = () => {
    setAnchorEl(null);
    settarget(null);
  };

  const menu = () => {
    return (
      <List style={{ padding: 0, textTransform: "capitalize" }}>
        <ListItemButton button>LeaderBoard</ListItemButton>
        <ListItemButton button>CustomiseAvatar</ListItemButton>
        <ListItemButton
          button
          onClick={() => {
            setmodalWidth("md");
            setmodalContent(<Tutorial onClose={onClose} />);
            setopenModal(true);
          }}
        >
          Tutorial
        </ListItemButton>
        <ListItemButton button>Help</ListItemButton>
      </List>
    );
  };

  return (
    <div className="exp_Container">
      <div
        id="video"
        style={{
          position: "fixed",
          top: 0,
          margin: "1rem",
          width: "300px",
          height: "300px",
        }}
      ></div>
      <DialogBox
        Content={modalContent}
        maxWidth={modalWidth}
        backgroundColor={"White"}
        open={openModal}
      />

      <div className="usersCount_container">
        <img src={usersLogo} />
        <text>100</text>
      </div>
      <div
        style={{
          position: "fixed",
          display: "flex",
          gap: "0.5em",
          right: "0",
          margin: "1em",
        }}
      >
        {/* <button
          className="exp_BTN"
          onClick={() => {
            setPerspectiveChange(!perspectiveChange);
            switchCam();
          }}
        >
          {<img style={{ width: "25px" }} src={camSwitch} />}
        </button> */}
        <button
          id="Options"
          style={{
            backgroundColor: target == "Options" ? "#0156E1" : "white",
            width: "100%",
          }}
          className="exp_BTN"
          onClick={(e) => {
            handleClick(e);
            setcontent(menu);
            setwidth("221px");
            setisBottom(false);
          }}
        >
          {
            <img
              id="Options"
              style={{
                width: "18px",
              }}
              src={target == "Options" ? optionsSelected : Options}
            />
          }
        </button>
      </div>
      <MenuComponent
        anchorEl={anchorEl}
        setAnchorEl={setAnchorEl}
        Content={content}
        width={width}
        isBottom={isBottom}
        handleClose={handleClose}
      />

      <Drawer
        openChat={openChat}
        setopenchat={setopenChat}
        displayMessages={displayMessages}
        setdisplayMessages={setdisplayMessages}
      />
      <Bar
        setopenModal={setopenModal}
        setopenChat={setopenChat}
        audioMuted={audioMuted}
        videoMuted={videoMuted}
        openChat={openChat}
        setcontent={setcontent}
        setwidth={setwidth}
        handleClick={handleClick}
        setisBottom={setisBottom}
        target={target}
        setmodalContent={setmodalContent}
        setmodalWidth={setmodalWidth}
        modalOpen={openModal}
        startAnim={startAnim}
        switchZone={switchZone}
        takeSelfie={takeSelfie}
        setdisplayMessages={setdisplayMessages}
      />
    </div>
  );
}

export default ExperienceUI;
