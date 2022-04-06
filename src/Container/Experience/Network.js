import * as BABYLON from "babylonjs";
import { io } from "socket.io-client";
import "babylonjs-loaders";
import { store } from "../../redux/redux";
import { localPlayer, setCharacter } from "./Player";

const EndPoint = "http://localhost:5000/";

export const socket = io(EndPoint, {
  transports: ["websocket"],
  upgrade: false,
});

let AllUsers = [];
let currentScene = null;

export const spawnRemotePlayer = async (userId, name, scene, avatarConfig) => {
  console.log(userId, name, avatarConfig);
  console.log(localPlayer);
  const remotePlayer = localPlayer.clone();
  console.log(remotePlayer);
  remotePlayer.name = userId;

  //nameplate

  //avatarConfig
  setCharacter(remotePlayer, avatarConfig);
  return remotePlayer;
};

export const joinRoom = (scene, avatarConfig) => {
  currentScene = scene;
  const user_ID = store.getState().UserReducer.userData.UUID;
  const user_Name = store.getState().UserReducer.userData.FirstNam;
  const room_ID = store.getState().UserReducer.userData.Room_Id;
  currentScene = scene;

  socket.on("pingCurrentPos", () => {
    const user = scene.getMeshByName(user_ID);
    if (user) {
      const newPosition = {
        x: user.position.x,
        y: user.position.y,
        z: user.position.z,
      };
      const newRotation = {};
      socket.emit("pos", {
        userId: user_ID,
        room: room_ID,
        newpos: newPosition,
        newRot: newRotation,
      });
    }
  });

  socket.emit(
    "join",
    {
      userId: user_ID,
      name: user_Name,
      room: room_ID,
      avatarConfig: avatarConfig,
    },
    ({ responseCode, users }) => {
      if (responseCode == "DP_SESSION") {
        console.log("Session Already Exists");
        window.location.href = "http://localhost:3000";
        return;
      }
      AllUsers = users;
      AllUsers.forEach((element) => {
        if (element.userId !== user_ID) {
          spawnRemotePlayer(
            element.userId,
            element.name,
            scene,
            element.avatarConfig
          ).then((remoteplayer) => {
            remoteplayer.position = new BABYLON.Vector3(-0.1, 1.4, 19.4);
            socket.emit("pingCurrentPos", { room_ID: room_ID });
          });
        }
      });

      const user = scene.getMeshByName(user_ID);

      if (user) {
        user.onAfterWorldMatrixUpdateObservable.add(() => {
          const newPosition = {
            x: user.position.x,
            y: user.position.y,
            z: user.position.z,
          };
          const newRotation = {};
          socket.emit("pos", {
            userId: user_ID,
            room: room_ID,
            newpos: newPosition,
            newRot: newRotation,
          });
        });
      }
    }
  );

  socket.on("newuserjoined", ({ userId, name, avatarConfig }) => {
    spawnRemotePlayer(userId, name, scene, avatarConfig).then(
      (remoteplayer) => {
        remoteplayer.position = new BABYLON.Vector3(-0.1, 1.4, 19.4);
      }
    );
  });

  socket.on("userleft", ({ userId }) => {
    try {
      scene.getMeshByName(userId).dispose();
    } catch (err) {
      console.log("user does not exist");
    }
  });

  socket.on("rem-pos", ({ userId, changePos, changeRot }) => {
    const mesh = scene.getMeshByName(userId);
    if (mesh) {
      mesh.position = new BABYLON.Vector3(
        changePos.x,
        changePos.y,
        changePos.z
      );
      mesh.rotation = new BABYLON.Vector3(0, changeRot.y, 0);
    }
  });
};
export const localUserLeave = () => {
  socket.emit("leaveroom");
};
