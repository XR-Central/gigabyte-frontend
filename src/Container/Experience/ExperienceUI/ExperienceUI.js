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

  const onClose = () => {
    setopenModal(false);
  };
  const [modalContent, setmodalContent] = useState(
    <Tutorial onClose={onClose} />
  );
  useEffect(() => {
    setaudioMuted(VideoReducer.audioMuted);
    setvideoMuted(VideoReducer.videoMuted);
  }, [VideoReducer]);
  useEffect(() => {
    joinCall();
    joinChat();
  }, []);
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
    // <div style={{ position: "fixed" }}>
    //   <div
    //     id="video"
    //     style={{
    //       position: "fixed",
    //       top: 0,
    //       margin: "1rem",
    //       width: "300px",
    //       height: "300px",
    //     }}
    //   ></div>
    //   <div
    //     style={{
    //       backgroundColor: "white",
    //       transform: openChat ? "translate(0px)" : "translate(500px)",
    //       width: "500px",
    //       height: "100vh",
    //       position: "fixed",
    //       right: 0,
    //       display: "flex",
    //       flexDirection: "column",
    //       justifyContent: "space-between",
    //       transition: "0.2s",
    //     }}
    //   >
    //     <div
    //       style={{
    //         maxHeight: "700px",
    //         overflowY: "auto",
    //         display: "flex",
    //         flexDirection: "column",
    //         width: "inherit",
    //         height: "100%",
    //       }}
    //     >
    //       {displayMessages.length > 0 &&
    //         displayMessages.map(
    //           (e) =>
    //             e.message != "" && (
    //               <div
    //                 key={e.message}
    //                 style={{
    //                   padding: "1rem",
    //                   display: "flex",
    //                   flexDirection: "column",
    //                 }}
    //               >
    //                 <div
    //                   style={{
    //                     alignSelf: e?.isLocal ? "flex-start" : "flex-end",
    //                     color: "black",
    //                   }}
    //                 >
    //                   {e?.isLocal ? "me" : e?.id}
    //                   <button
    //                     disabled={role != "admin" && !e.isLocal}
    //                     onClick={() => {
    //                       if (!e.isLocal) {
    //                         sendActionMessage({
    //                           type: "MUTE_USER",
    //                           id: e.id,
    //                           audioMuted: false,
    //                         });
    //                       } else {
    //                         toggleAudio();
    //                       }
    //                     }}
    //                   >
    //                     Mute Audio
    //                   </button>
    //                   <button
    //                     disabled={role != "admin" && !e.isLocal}
    //                     onClick={() => {
    //                       if (!e.isLocal) {
    //                         sendActionMessage({
    //                           type: "CAMERA_OFF_USER",
    //                           id: e.id,
    //                           videoMuted: false,
    //                         });
    //                       } else {
    //                         toggleVideo();
    //                       }
    //                     }}
    //                   >
    //                     Mute Video
    //                   </button>
    //                   {!e.isLocal && (
    //                     <button
    //                       disabled={role != "admin"}
    //                       onClick={() => {
    //                         sendActionMessage({
    //                           type: "KICK_USER",
    //                           id: e.id,
    //                         });
    //                       }}
    //                     >
    //                       Kick
    //                     </button>
    //                   )}
    //                 </div>
    //                 <div
    //                   style={{
    //                     alignSelf: e?.isLocal ? "flex-start" : "flex-end",
    //                     color: "black",
    //                   }}
    //                 >
    //                   {e?.message}
    //                 </div>
    //               </div>
    //             )
    //         )}
    //     </div>
    //     <input
    //       value={message}
    //       onChange={(e) => {
    //         setmessage(e.target.value);
    //       }}
    //     />
    //     <button
    //       onClick={() => {
    //         sendMessage(message);
    //         setmessage("");
    //       }}
    //     >
    //       SEND
    //     </button>
    //   </div>

    //   <div style={{ position: "fixed", bottom: 0, margin: "1rem" }}>
    //     <button
    //       onClick={() => {
    //         toggleAudio();
    //       }}
    //     >
    //       audio
    //     </button>
    //     <button
    //       onClick={() => {
    //         toggleVideo();
    //       }}
    //     >
    //       VIDEO
    //     </button>
    //     <button
    //       onClick={() => {
    //         setopenChat(!openChat);
    //       }}
    //     >
    //       CHAT
    //     </button>
    //   </div>
    // </div>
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
      {/* <div
        id="video"
        style={{
          position: "fixed",
          top: 0,
          margin: "1rem",
          width: "300px",
          height: "300px",
        }}
      ></div> */}

      <Drawer setopenchat={setopenChat} openChat={openChat} />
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
      />
    </div>
  );
}

export default ExperienceUI;
