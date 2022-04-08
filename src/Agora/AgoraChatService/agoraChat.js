import AgoraRTM from "agora-rtm-sdk";
import { getchatToken } from "../../API/API";
import {
  CHAT_USER_ADDED,
  CHAT_USER_LEFT,
  MESSAGE_RECIEVED,
  MESSAGE_SENT,
} from "../../redux/actions/agoraChatAction";
import {
  REMOTE_USER,
  REMOTE_USER_LEFT,
  UPDATE_LOCAL_AGORA_DATA,
} from "../../redux/actions/agoraVideoAction";
import { store } from "../../redux/redux";
import {
  leaveCall,
  toggleAudio,
  toggleVideo,
} from "../AgoraVideoService/agoraVideoService";

let options = {
  uid: "",
  token: "",
  ChannelName: "",
  Channel: "",
  APP_ID: "",
};

let client = null;

export const joinChat = async () => {
  options.uid = store.getState().UserReducer.userData.UUID;
  options.ChannelName = store.getState().UserReducer.userData.Room_Id;
  console.log(options.uid);
  await getchatToken(options.uid).then((result) => {
    options.token = result.token;
    options.APP_ID = result.app_id;
    client = AgoraRTM.createInstance(options.APP_ID);
    options.Channel = client.createChannel(options.ChannelName);
    registerListeners();
    client.login({ uid: options.uid, token: options.token }).then((e) => {
      options.Channel.join();
    });
  });
};

const registerListeners = () => {
  client.on("ConnectionStateChanged", (e) => {
    console.log(e);
  });
  options.Channel.on("MemberJoined", (id) => {
    store.dispatch(CHAT_USER_ADDED({ id: id }));
  });
  options.Channel.on("ChannelMessage", (msg, id) => {
    const messageData = JSON.parse(msg.text);
    switch (messageData.type) {
      case "TEXT_MESSAGE": {
        store.dispatch(MESSAGE_RECIEVED({ id: id, message: messageData.Data }));
        break;
      }

      case "MUTE_USER": {
        if (messageData.id != options.uid) {
          store.dispatch(
            REMOTE_USER({
              userID: messageData.id,
              audioMuted: messageData.audioMuted,
            })
          );
        } else {
          if (!store.getState().VideoReducer.localAgoraData.audioMuted) {
            toggleAudio();
          }
        }
        break;
      }
      case "CAMERA_OFF_USER": {
        if (messageData.id != options.uid) {
          store.dispatch(
            REMOTE_USER({
              userID: messageData.id,
              videoMuted: messageData.videoMuted,
            })
          );
        } else {
          if (!store.getState().VideoReducer.localAgoraData.videoMuted) {
            toggleVideo();
          }
        }
        break;
      }
      case "KICK_USER": {
        if (messageData.id === options.uid) {
          leaveCall().then(async () => {
            Leave().then(() => {
              alert("You have been Kicked");
            });
          });
        }
        break;
      }
    }
  });
  options.Channel.on("MemberLeft", (id) => {
    store.dispatch(CHAT_USER_LEFT({ id: id }));
  });
};

export const sendMessage = (msg) => {
  console.log(msg);
  if (msg != "") {
    const message = JSON.stringify({
      type: "TEXT_MESSAGE",
      Data: msg,
    });
    options.Channel.sendMessage({ text: message }).then(() => {
      store.dispatch(MESSAGE_SENT({ id: options.uid, message: msg }));
    });
  }
};

export const sendActionMessage = async (msg) => {
  options.Channel.sendMessage({ text: JSON.stringify(msg) });
};

export const Leave = async () => {
  await client.logout();
};
