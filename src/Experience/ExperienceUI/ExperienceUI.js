import React, { useEffect, useState } from "react";
import {
  joinChat,
  Leave,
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
  const [displayMessages, setdisplayMessages] = useState([]);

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
    <div>
      <div
        style={{
          maxHeight: "500px",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          width: "100%",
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
        onChange={(e) => {
          setmessage(e.target.value);
        }}
      ></input>
      <button
        onClick={() => {
          sendMessage(message);
        }}
      >
        SEND
      </button>
      <button
        onClick={() => {
          Leave(message);
        }}
      >
        LOGUT
      </button>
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
    </div>
  );
}

export default ExperienceUI;
