import { Avatar } from "@mui/material";
import React from "react";
import "./ChatPanel.css";

function ChatPanel({ setchatopen, displayMessages }) {
  return (
    <>
      <div className="messagePanel">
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
                    {e?.isLocal ? (
                      <div className="initials_container">
                        <Avatar>M</Avatar>
                        <text>Me</text>
                      </div>
                    ) : (
                      <div className="initials_container">
                        <Avatar>{e?.id.split("_")[1][0]}</Avatar>
                        <text>{e?.id.split("_")[1]}</text>
                      </div>
                    )}
                  </div>
                  <div
                    className="Message_Container"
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
    </>
  );
}

export default ChatPanel;
