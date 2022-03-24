import * as BABYLON from "babylonjs";
import { io } from "socket.io-client";
import "babylonjs-loaders";

import StaticAvatar from "../assets/02.glb";

const EndPoint = "http://localhost:5000/";

export let remotePlayer;

export const socket = io(EndPoint, {
  transports: ["websocket"],
  upgrade: false,
});

let AllUsers = [];
let currentScene = null;

const spawnRemotePlayer = async (userId, name, scene, avatarConfig) => {
  BABYLON.SceneLoader.ImportMeshAsync("", StaticAvatar, "", scene, null).then(
    (loadedMesh) => {
      let secondSkeleton = loadedMesh.skeletons[0];

      remotePlayer = loadedMesh.meshes[0];
      remotePlayer.isPickable = false;
      remotePlayer.enableCollisions = true;
      scene.cameras[0].lockedTarget = remotePlayer;
      remotePlayer.scaling = new BABYLON.Vector3(0.1, 0.1, -0.1);
      remotePlayer.name = name;
      remotePlayer.position = new BABYLON.Vector3(-2, 0, 5);
    }
  );
};

export const joinRoom = (camera, scene, avatarConfig) => {
  currentScene = scene;
  const user_ID = Math.random(1, 2).toString();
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
    ({ users }) => {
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
