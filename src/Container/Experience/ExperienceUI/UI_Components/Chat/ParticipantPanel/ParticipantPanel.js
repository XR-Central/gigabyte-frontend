import { Avatar, IconButton } from "@mui/material";
import React, { useEffect, useState } from "react";
import "./ParticipantPanel.css";
import { useSelector } from "react-redux";
import LogoutIcon from "@mui/icons-material/Logout";
import {
  MicOffOutlined,
  MicOutlined,
  VideocamOffOutlined,
  VideocamOutlined,
} from "@mui/icons-material";
import { sendActionMessage } from "../../../../../../Agora/AgoraChatService/agoraChat";
import {
  toggleAudio,
  toggleVideo,
} from "../../../../../../Agora/AgoraVideoService/agoraVideoService";

function ParticipantPanel() {
  const messageReducer = useSelector((state) => state.MessageReducer);
  const RemotevideoReducer = useSelector(
    (state) => state.VideoReducer.remoteUsers
  );
  const localagoraData = useSelector(
    (state) => state.VideoReducer.localAgoraData
  );
  const userReducer = useSelector((state) => state.UserReducer.userData);

  const role = userReducer.Role;
  const userName = userReducer.UUID + "_" + userReducer.FirstName;
  const [users, setusers] = useState({});
  useEffect(() => {
    const temp = {};
    Object.keys(messageReducer.Messages.Users).forEach((e) => {
      temp[e] = "";
      setusers(temp);
    });
    console.log(users);
  }, [messageReducer]);

  return (
    <div style={{ overflowY: "auto", maxHeight: "94vh" }}>
      {Object.keys(users).map((e) => (
        <>
          <div className="participant_container">
            <div className="name_Container">
              <Avatar>{e.split("_")[1][0]}</Avatar>
              <text>{e.split("_")[1]}</text>
            </div>
            <div className="controls_container">
              <IconButton
                disabled={role != "admin"}
                onClick={() => {
                  if (e != userName) {
                    sendActionMessage({
                      type: "CAMERA_OFF_USER",
                      id: e,
                      videoMuted: false,
                    });
                  } else {
                    toggleVideo();
                  }
                }}
              >
                {e != userName ? (
                  RemotevideoReducer[e]?.videoMuted ? (
                    <VideocamOffOutlined style={{ color: "red" }} />
                  ) : (
                    <VideocamOutlined style={{ color: "grey" }} />
                  )
                ) : localagoraData.videoMuted ? (
                  <VideocamOffOutlined style={{ color: "red" }} />
                ) : (
                  <VideocamOutlined style={{ color: "grey" }} />
                )}
              </IconButton>
              <IconButton
                disabled={role != "admin"}
                onClick={() => {
                  if (e != userName) {
                    sendActionMessage({
                      type: "MUTE_USER",
                      id: e,
                      audioMuted: false,
                    });
                  } else {
                    toggleAudio();
                  }
                }}
              >
                {e != userName ? (
                  RemotevideoReducer[e]?.audioMuted ? (
                    <MicOffOutlined style={{ color: "red" }} />
                  ) : (
                    <MicOutlined style={{ color: "grey" }} />
                  )
                ) : localagoraData.audioMuted ? (
                  <MicOffOutlined style={{ color: "red" }} />
                ) : (
                  <MicOutlined style={{ color: "grey" }} />
                )}
              </IconButton>
              {e != userName && role == "admin" && (
                <IconButton
                  onClick={() => {
                    sendActionMessage({
                      type: "KICK_USER",
                      id: e,
                    });
                  }}
                >
                  <LogoutIcon style={{ color: "grey" }} />
                </IconButton>
              )}
            </div>
          </div>
        </>
      ))}
    </div>
  );
}

export default ParticipantPanel;
