import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  sendActionMessage,
  sendMessage,
} from "../../../../../Agora/AgoraChatService/agoraChat";
import {
  toggleAudio,
  toggleVideo,
} from "../../../../../Agora/AgoraVideoService/agoraVideoService";
import "./Drawer.css";
import sendBtn from "../../assets/send.png";
import emojiBtn from "../../assets/smile.png";

function Drawer({ openChat }) {
  const [selectedTab, setselectedTab] = useState(0);
  const [message, setmessage] = useState("");
  const messages = useSelector((state) => state.MessageReducer.Messages);
  const [displayMessages, setdisplayMessages] = useState([]);
  const role = "admin";

  useEffect(() => {
    console.log(messages);
    if (Object.keys(messages).length > 0) {
      Object.keys(messages).forEach((e) => {
        setdisplayMessages([...displayMessages, messages[e]]);
      });
    }
  }, [messages]);
  return (
    <div data-openChat={openChat} className="drawer">
      <div className="chat_container">
        <div className="Toggler_Container">
          <button
            data-selectedTab={selectedTab == 0 ? true : false}
            onClick={() => {
              setselectedTab(0);
            }}
          >
            Chat
          </button>
          <button
            data-selectedTab={selectedTab == 1 ? true : false}
            onClick={() => {
              setselectedTab(1);
            }}
          >
            Participants
          </button>
        </div>
        <div className="messagePanel">
          {displayMessages.length > 0 &&
            displayMessages.map(
              (e) =>
                e.message != "" && (
                  <div
                    key={e.message}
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
                            sendActionMessage({
                              type: "KICK_USER",
                              id: e.id,
                            });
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
        <div className="chat_input_holder">
          <input className="chat_input" placeholder="Message..." />
          <button> {<img style={{ width: "100%" }} src={emojiBtn} />}</button>
          <button
            onClick={() => {
              sendMessage(message);
              setmessage("");
            }}
          >
            {<img style={{ width: "100%" }} src={sendBtn} />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Drawer;
