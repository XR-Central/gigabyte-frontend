import React, { useState } from "react";
import "./Drawer.css";
import ChatPanel from "./ChatPanel/ChatPanel";
import ParticipantPanel from "./ParticipantPanel/ParticipantPanel";

function Drawer({ openChat, setopenchat }) {
  const [selectedTab, setselectedTab] = useState(0);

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
        {selectedTab == 0 && <ChatPanel setchatopen={setopenchat} />}
        {selectedTab == 1 && <ParticipantPanel />}
      </div>
    </div>
  );
}

export default Drawer;
