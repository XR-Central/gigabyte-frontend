import AgoraRTM from "agora-rtm-sdk";
import { getchatToken } from "../../API/API";
import {
  CHAT_USER_ADDED,
  CHAT_USER_LEFT,
  MESSAGE_RECIEVED,
  MESSAGE_SENT,
} from "../../redux/actions/agoraChatAction";
import { store } from "../../redux/redux";

let options = {
  uid: "",
  token: "",
  ChannelName: "hell",
  Channel: "",
  APP_ID: "",
};

let client = null;

export const joinChat = async () => {
  options.uid = store.getState().UserReducer.userData.uid;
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
    store.dispatch(MESSAGE_RECIEVED({ id: id, message: msg.text }));
  });
  options.Channel.on("MemberLeft", (id) => {
    store.dispatch(CHAT_USER_LEFT({ id: id }));
  });
};

export const sendMessage = (msg) => {
  if (msg != "") {
    options.Channel.sendMessage({ text: msg }).then(() => {
      store.dispatch(MESSAGE_SENT({ id: options.uid, message: msg }));
    });
  }
};

export const Leave = () => {
  client.logout();
};
