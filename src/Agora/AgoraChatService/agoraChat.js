import AgoraRTM from "agora-rtm-sdk";
import { getChatToken } from "./chatToken";

let options = {
  uid: "",
  token: "",
  Channel: "Temp",
};

//certificate: de9359650da74da9b8aafbafadb6ed22
const APP_ID = "9f69e17e20fd417fb068187410e509fe";
const client = AgoraRTM.createInstance(APP_ID);

export const joinChat = () => {
  options.uid = Math.random(0, 1) * 100000;
  const Channel = client.createChannel(options.Channel);
  options.token = getChatToken(options.uid);
  client.on("MessageFromPeer", (msg, id) => {
    console.log(`${msg} from ${id}`);
  });
  Channel.on("MemberJoined", (id) => {
    console.log(`${id} Joined`);
  });
  Channel.on("ChannelMessage", (msg, id) => {
    console.log(`${msg} from ${id}`);
  });
  Channel.on("MemberLeft", (id) => {
    console.log(`${id} left`);
  });
  client.login({ uid: options.uid, token: options.token });
  Channel.join();
};
