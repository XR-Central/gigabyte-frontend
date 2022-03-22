import * as BABYLON from "babylonjs";
import Avatar from "../assets/Animated.glb";

export const spawnLocalPlayer = (name, parent, scene) => {
  const mesh = BABYLON.SceneLoader.ImportMeshAsync(
    "",
    Avatar,
    "",
    scene,
    null
  ).then((loadedMesh) => {
    let rootMesh = loadedMesh.meshes[0];
    rootMesh.parent = parent;
    rootMesh.name = name;
    rootMesh.position = new BABYLON.Vector3(0, 0, 5);
  });
};
