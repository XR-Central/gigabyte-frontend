import React, { useEffect, useState } from "react";
import {
  joinChat,
  sendActionMessage,
  sendMessage,
} from "../../../Agora/AgoraChatService/agoraChat";
import Options from "./assets/options.png";
import { useSelector } from "react-redux";
import { joinCall } from "../../../Agora/AgoraVideoService/agoraVideoService";
import "./ExperienceUI.css";
import Bar from "./UI_Components/Bar/Bar";
import Drawer from "./UI_Components/Chat/Drawer";

function ExperienceUI() {
  const VideoReducer = useSelector(
    (state) => state.VideoReducer.localAgoraData
  );

  const [audioMuted, setaudioMuted] = useState(true);
  const [videoMuted, setvideoMuted] = useState(true);
  const [openChat, setopenChat] = useState(false);

  useEffect(() => {
    setaudioMuted(VideoReducer.audioMuted);
    setvideoMuted(VideoReducer.videoMuted);
  }, [VideoReducer]);

  useEffect(() => {
    joinCall();
    joinChat();
  }, []);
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
      <div style={{ position: "fixed", right: "0", margin: "1em" }}>
        <button className="exp_BTN">
          {<img style={{ width: "18px" }} src={Options} />}
        </button>
      </div>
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
        setopenChat={setopenChat}
        audioMuted={audioMuted}
        videoMuted={videoMuted}
        openChat={openChat}
      />
    </div>
  );
}

export default ExperienceUI;
