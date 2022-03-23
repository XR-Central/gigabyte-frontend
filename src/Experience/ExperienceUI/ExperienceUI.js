import React, { useEffect, useState } from "react";
import {
  joinChat,
  Leave,
  sendActionMessage,
  sendMessage,
} from "../../Agora/AgoraChatService/agoraChat";
import { useSelector } from "react-redux";
import {
  joinCall,
  toggleAudio,
  toggleVideo,
} from "../../Agora/AgoraVideoService/agoraVideoService";
import { store } from "../../redux/redux";
import { ADD_USER_INFO } from "../../redux/actions/userDataAction";

function ExperienceUI() {
  const [message, setmessage] = useState("");
  const messages = useSelector((state) => state.MessageReducer.Messages);
  const role = "admin";
  const [displayMessages, setdisplayMessages] = useState([]);
  const [openChat, setopenChat] = useState(false);

  useEffect(() => {
    if (Object.keys(messages).length > 0) {
      Object.keys(messages).forEach((e) => {
        setdisplayMessages([...displayMessages, messages[e]]);
      });
    }
  }, [messages]);

  useEffect(() => {
    store.dispatch(
      ADD_USER_INFO({
        uid: (Math.random(0, 1) * 10000).toString(),
      })
    );
    joinCall();
    joinChat();
  }, []);
  return (
    <div style={{ position: "fixed" }}>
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
      <div
        style={{
          backgroundColor: "white",
          transform: openChat ? "translate(0px)" : "translate(500px)",
          width: "500px",
          height: "100vh",
          position: "fixed",
          right: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transition: "0.2s",
        }}
      >
        <div
          style={{
            maxHeight: "700px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            width: "inherit",
            height: "100%",
          }}
        >
          {displayMessages.length > 0 &&
            displayMessages.map(
              (e) =>
                e.message != "" && (
                  <div
                    style={{
                      padding: "1rem",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        alignSelf: e?.isLocal ? "flex-start" : "flex-end",
                        color: "black",
                      }}
                    >
                      {e?.isLocal ? "me" : e?.id}
                      <button
                        disabled={role != "admin" && !e.isLocal}
                        onClick={() => {
                          if (!e.isLocal) {
                            sendActionMessage({
                              type: "MUTE_USER",
                              id: e.id,
                              audioMuted: false,
                            });
                          } else {
                            toggleAudio();
                          }
                        }}
                      >
                        Mute Audio
                      </button>
                      <button
                        disabled={role != "admin" && !e.isLocal}
                        onClick={() => {
                          if (!e.isLocal) {
                            sendActionMessage({
                              type: "CAMERA_OFF_USER",
                              id: e.id,
                              videoMuted: false,
                            });
                          } else {
                            toggleVideo();
                          }
                        }}
                      >
                        Mute Video
                      </button>
                      {!e.isLocal && (
                        <button
                          disabled={role != "admin"}
                          onClick={() => {
                            if (!e.isLocal) {
                              sendActionMessage({
                                type: "KICK_USER",
                                id: e.id,
                              });
                            }
                          }}
                        >
                          Kick
                        </button>
                      )}
                    </div>
                    <div
                      style={{
                        alignSelf: e?.isLocal ? "flex-start" : "flex-end",
                        color: "black",
                      }}
                    >
                      {e?.message}
                    </div>
                  </div>
                )
            )}
        </div>
        <input
          value={message}
          onChange={(e) => {
            setmessage(e.target.value);
          }}
        />
        <button
          onClick={() => {
            sendMessage(message);
            setmessage("");
          }}
        >
          SEND
        </button>
      </div>

      <div style={{ position: "fixed", bottom: 0, margin: "1rem" }}>
        <button
          onClick={() => {
            toggleAudio();
          }}
        >
          audio
        </button>
        <button
          onClick={() => {
            toggleVideo();
          }}
        >
          VIDEO
        </button>
        <button
          onClick={() => {
            setopenChat(!openChat);
          }}
        >
          CHAT
        </button>
      </div>
    </div>
  );
}

export default ExperienceUI;
