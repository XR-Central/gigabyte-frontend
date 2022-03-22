import AgoraRTC from "agora-rtc-sdk-ng";
import { getVideoToken } from "../../API/API";
import {
  REMOTE_USER,
  UPDATE_LOCAL_AGORA_DATA,
  REMOTE_USER_LEFT,
} from "../../redux/actions/agoraVideoAction";
import { store } from "../../redux/redux";

let APP_ID = null;
let TOKEN = null;
let CHANNEL = null;
let uid = null;
let localTracks = { audioTrack: "", videoTrack: "" };

const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
let container = null;

AgoraRTC.setLogLevel(3);
const handleErr = (err) => {
  console.log(err);
};

export const joinCall = async () => {
  container = document.getElementById("container");
  uid = store.getState().UserReducer.userData.uid;
  CHANNEL = "hell";
  await getVideoToken(uid, CHANNEL).then((data) => {
    APP_ID = data.app_id;
    TOKEN = data.token;
  });

  AgoraRTC.onMicrophoneChanged = (info) => {
    AgoraRTC.getMicrophones().then((e) => {
      localTracks.audioTrack
        .setDevice(e[0].deviceId)
        .then(() => {
          console.log("set device success");
        })
        .catch((e) => {
          console.log("set device error", e);
        });
    });
  };
  await client.join(APP_ID, CHANNEL, TOKEN, uid).catch(handleErr);
  client.on("user-published", handleUserjoined);
  client.on("user-left", handleUserLeft);
  client.on("user-unpublished", handleUnpublished);
  await AgoraRTC.createMicrophoneAudioTrack({ AEC: true, ANS: true })
    .then(async (e) => {
      localTracks.audioTrack = e;
      store.dispatch(
        UPDATE_LOCAL_AGORA_DATA({
          audioMuted: false,
          audioTrack: e,
          MicPermission: true,
        })
      );
      client.publish(e).then(async () => {
        await toggleAudio();
      });
    })
    .catch((e) => {
      store.dispatch(
        UPDATE_LOCAL_AGORA_DATA({
          audioMuted: true,
          audioTrack: undefined,
          MicPermission: false,
        })
      );
    });
  await AgoraRTC.createCameraVideoTrack()
    .then(async (e) => {
      e.play(document.getElementById("video"));
      localTracks.videoTrack = e;
      store.dispatch(
        UPDATE_LOCAL_AGORA_DATA({
          videoMuted: false,
          videoTrack: e,
          CamPermission: true,
        })
      );
      client.publish(e).then(async () => {
        await localTracks.videoTrack.setEnabled(false);
        store.dispatch(
          UPDATE_LOCAL_AGORA_DATA({
            videoMuted: true,
          })
        );
      });
    })
    .catch((e) => {
      store.dispatch(
        UPDATE_LOCAL_AGORA_DATA({
          videoMuted: true,
          videoTrack: undefined,
          CamPermission: false,
        })
      );
    });
};

const handleUserjoined = async (user, mediatype) => {
  await client.subscribe(user, mediatype);
  if (user.uid != uid) {
    if (mediatype == "video") {
      const temp = document.createElement("div");
      temp.id = user.uid;
      container.append(temp);
      user?.videoTrack?.play(temp);
      store.dispatch(
        REMOTE_USER({
          userID: user.uid,
          videoTrack: user.videoTrack,
          videoMuted: false,
        })
      );
    } else if (mediatype == "audio") {
      store.dispatch(
        REMOTE_USER({
          userID: user.uid,
          audioTrack: user.audioTrack,
          audioMuted: false,
        })
      );
    }
  }
};

const handleUnpublished = (user, mediaType) => {
  if (user.uid != uid) {
    if (mediaType == "video") {
      document.getElementById(user.uid)?.remove();
      store.dispatch(
        REMOTE_USER({
          userID: user.uid,
          videoMuted: true,
        })
      );
    } else {
      store.dispatch(
        REMOTE_USER({
          userID: user.uid,
          audioMuted: true,
        })
      );
    }
  }
};

const handleUserLeft = (user) => {
  if (user.uid != uid) {
    store.dispatch(REMOTE_USER_LEFT({ id: user.uid }));
  }
};

async function toggleAudio() {
  if (store.getState().VideoReducer.localAgoraData.MicPermission) {
    if (localTracks.audioTrack.enabled) {
      await localTracks.audioTrack.setEnabled(false);
    } else {
      await localTracks.audioTrack.setEnabled(true);
    }
    store.dispatch(
      UPDATE_LOCAL_AGORA_DATA({
        audioMuted: !localTracks.audioTrack.enabled,
      })
    );
  }
}

const toggleVideo = async () => {
  if (store.getState().VideoReducer.localAgoraData.CamPermission) {
    if (localTracks.videoTrack.enabled) {
      await localTracks.videoTrack.setEnabled(false);
    } else {
      await localTracks.videoTrack.setEnabled(true);
    }
    store.dispatch(
      UPDATE_LOCAL_AGORA_DATA({
        videoMuted: !localTracks.videoTrack.enabled,
      })
    );
  }
};

const leaveCall = async () => {
  await client.leave();
};

export { toggleAudio, toggleVideo, leaveCall };
