import * as BABYLON from "babylonjs";
import { io } from "socket.io-client";
import "babylonjs-loaders";
import { store } from "../redux/redux";

const EndPoint = "http://localhost:5000/";

export const socket = io(EndPoint, {
  transports: ["websocket"],
  upgrade: false,
});

let AllUsers = [];
let currentScene = null;

export const spawnRemotePlayer = async (userId, name, scene, avatarConfig) => {
  const player = BABYLON.MeshBuilder.CreateBox(
    name,
    { size: 1, sideOrientation: BABYLON.Mesh.DOUBLESIDE },
    scene
  );

  return player;
};

export const joinRoom = (camera, scene, avatarConfig) => {
  currentScene = scene;
  const user_ID = store.getState().UserReducer.userData.UUID;
  const user_Name = Math.random(1, 2).toString();
  const room_ID = "FirstRoom";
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

  //anim played
  socket.on("emoteUsed", ({ userId, animIndex }) => {
    const mesh = scene.getMeshByName(userId);
    if (mesh) {
      console.log(animIndex);
    }
  });
};

export const animPlayed = (uid, roomid, animIndex) => {
  socket.emit("emote", { userId: uid, animIndex: animIndex, room_ID: roomid });
};

export const localUserLeave = () => {
  socket.emit("leaveroom");
};
