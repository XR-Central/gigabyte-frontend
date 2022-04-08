import React from "react";
import { sendMessage } from "../../../../../../Agora/AgoraChatService/agoraChat";
import sendBtn from "../../../assets/send.png";
import emojiBtn from "../../../assets/smile.png";

function ChatInput({ message, setmessage }) {
  return (
    <>
      <div className="chat_input_holder">
        <input
          className="chat_input"
          value={message}
          onChange={(e) => {
            setmessage(e.target.value);
          }}
          placeholder="Message..."
        />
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
    </>
  );
}

export default ChatInput;
