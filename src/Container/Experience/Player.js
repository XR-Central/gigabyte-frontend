import * as BABYLON from "babylonjs";
import { store } from "../../redux/redux";
import Avatar from "../assets/animatedModel1.glb";

import { loadedAnimations } from "./Viewer";

// import * as CANNON from "cannon";

var inputMap = {};
export let localPlayer;

export const spawnLocalPlayer = (name, camera, scene) => {
  BABYLON.SceneLoader.ImportMeshAsync("", Avatar, "", scene, null).then(
    (loadedMesh) => {
      //set config
      const avatarConfig = store.getState().AvatarReducer;

      let secondSkeleton = loadedMesh.skeletons[0];

      localPlayer = loadedMesh.meshes[0];
      setCharacter(localPlayer, avatarConfig);

      camera.lockedTarget = localPlayer;
      localPlayer.scaling = new BABYLON.Vector3(0.1, 0.1, -0.1);
      localPlayer.name = name;
      localPlayer.position = new BABYLON.Vector3(-5, 6, 250);
      localPlayer.rotation = new BABYLON.Vector3.Zero();
      const colliderMesh = BABYLON.MeshBuilder.CreateCapsule("collider");
      colliderMesh.checkCollisions = true;
      colliderMesh.isVisible = false;
      colliderMesh.position = new BABYLON.Vector3(-5, 8.4, 250);
      colliderMesh.scaling = new BABYLON.Vector3(2, 2.5, 2);
      colliderMesh.addChild(localPlayer);
      // colliderMesh.physicsImpostor = new BABYLON.PhysicsImpostor(
      //   colliderMesh,
      //   BABYLON.PhysicsImpostor.BoxImpostor,
      //   { mass: 1, restitution: 0.9 },
      //   scene
      // );

      console.log(colliderMesh);

      // window.CANNON = CANNON;
      // scene.enablePhysics();

      // // const physicsEngine = scene.getPhysicsEngine();
      // colliderMesh.physicsImpostor = new BABYLON.PhysicsImpostor(
      //   colliderMesh,
      //   BABYLON.PhysicsImpostor.CylinderImpostor,
      //   { mass: 1, friction: 0, restitution: 0.3 },
      //   scene
      // );
      // const navMesh = scene.getMeshByName("navmesh");
      // navMesh.physicsImpostor = new BABYLON.PhysicsImpostor(
      //   navMesh,
      //   BABYLON.PhysicsImpostor.BoxImpostor,
      //   { mass: 0, friction: 0, restitution: 0.7 },
      //   scene
      // );

      scene.getMaterialByName("transparentMat").alpha = 0;
      let i = -1;

      scene.getAnimationGroupByName("idle").play(true);

      if (loadedAnimations) {
        const idleAnim = scene
          .getAnimationGroupByName("idle")
          .clone("localPlayerIdleAnim", (target) => {
            let idx = secondSkeleton.getBoneIndexByName(target.name);
            return secondSkeleton.bones[idx];
          });
        const runningAnim = scene
          .getAnimationGroupByName("running")
          .clone("localPlayerRunningAnim", (target) => {
            let idx = secondSkeleton.getBoneIndexByName(target.name);
            return secondSkeleton.bones[idx];
          });
        if (idleAnim && runningAnim) {
          idleAnim.play(true);
        }

        document.addEventListener("keydown", (e) => {
          if (e.key === "w")
            startRunning(localPlayer, runningAnim, idleAnim, scene);
        });
        document.addEventListener("keyup", (e) => {
          if (e.key === "w") stopRunning(localPlayer, runningAnim, idleAnim);
        });
      }
      applyJerseyToLocalPlayer(localPlayer, scene);

      //onkeyPressChangeAnium
      document.addEventListener("keypress", (e) => {
        if (e.key === "i") {
          i++;
          if (i >= 6) {
            i = 0;
          }
          switchAnimation(secondSkeleton, i);
        }
      });
    }
  );
};

const startRunning = (player, runningAnim, idleAnim) => {
  runningAnim.play(false);
  idleAnim.stop();
};

const stopRunning = (player, runningAnim, idleAnim) => {
  idleAnim.play(false);
  runningAnim.stop();
};

export const keyboardEvents = (scene) => {
  scene.actionManager = new BABYLON.ActionManager(scene);
  scene.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnKeyDownTrigger,
      function (evt) {
        inputMap[evt.sourceEvent.key] = evt.sourceEvent.type == "keydown";
      }
    )
  );
  scene.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnKeyUpTrigger,
      function (evt) {
        inputMap[evt.sourceEvent.key] = "";
      }
    )
  );
};

const setCharacter = (rootMesh, avatarConfig) => {
  console.log(rootMesh);
  const meshes = rootMesh._children[0].getChildren();
  meshes.forEach((ch_mesh) => {
    switch (ch_mesh.name.split("_")[0]) {
      case "Hair":
        ch_mesh.setEnabled(false);
        if (ch_mesh.name.split("_")[1] == avatarConfig.Hair) {
          console.log("hello");
          ch_mesh.setEnabled(true);
        }
        break;
      case "Top":
        ch_mesh.setEnabled(false);
        if (ch_mesh.name.split("_")[1] == avatarConfig.Top) {
          ch_mesh.setEnabled(true);
        }
        break;
      case "Bottom":
        ch_mesh.setEnabled(false);
        if (ch_mesh.name.split("_")[1] == avatarConfig.Bottom) {
          ch_mesh.setEnabled(true);
        }
        break;
      case "Eyeglass":
        ch_mesh.setEnabled(false);
        if (ch_mesh.name.split("_")[1] == avatarConfig.Eyeglass) {
          ch_mesh.setEnabled(true);
        }
        break;
      case "Beard":
        ch_mesh.setEnabled(false);
        if (ch_mesh.name.split("_")[1] == avatarConfig.Beard) {
          ch_mesh.setEnabled(true);
        }
        break;

      case "body":
        ch_mesh.material.albedoColor = BABYLON.Color3.FromHexString(
          avatarConfig.skinColor
        );
    }
  });
};

export const inputController = (camera, scene) => {
  var cameraForwardRayPosition = camera.getForwardRay().direction;
  var cameraForwardRayPositionWithoutY = new BABYLON.Vector3(
    -cameraForwardRayPosition.x,
    0,
    -cameraForwardRayPosition.z
  );
  if (inputMap["w"]) {
    localPlayer.parent.lookAt(
      localPlayer.parent.position.add(cameraForwardRayPositionWithoutY),
      0,
      0,
      0
    );
    // localPlayer.parent.position = localPlayer.parent.position.add(
    //   new BABYLON.Vector3(
    //     cameraForwardRayPosition.x * 0.1,
    //     0,
    //     cameraForwardRayPosition.z * 0.1
    //   )
    // );

    localPlayer.parent.moveWithCollisions(
      new BABYLON.Vector3(
        cameraForwardRayPosition.x * 0.1,
        0,
        cameraForwardRayPosition.z * 0.1
      )
    );
    const runningAnim = scene.getAnimationGroupByName("running");
    runningAnim.play(false);
  }
  if (inputMap["s"]) {
    localPlayer.parent.moveWithCollisions(
      localPlayer.forward.scaleInPlace(-0.1)
    );
  }
  // if (inputMap["a"]) {
  //   localPlayer.addRotation(0, -0.01, 0);
  // }
  // if (inputMap["d"]) {
  //   localPlayer.addRotation(0, 0.01, 0);
  // }
};

function switchAnimation(skeleton, animIndex) {
  console.log(animIndex);
  if (skeleton["animPlaying"]) {
    console.log("disposing old anim", skeleton["animPlaying"]);
    skeleton["animPlaying"].stop();
    skeleton["animPlaying"].dispose();
  }

  let cloneAnim = loadedAnimations[animIndex].clone("clonedAnim", (target) => {
    let idx = skeleton.getBoneIndexByName(target.name);
    return skeleton.bones[idx];
  });
  cloneAnim.play(false);
  skeleton["animPlaying"] = cloneAnim;

  cloneAnim.onAnimationGroupEndObservable.add(() => {
    cloneAnim.dispose();
  });
}

const applyJerseyToLocalPlayer = (localPlayer, scene) => {
  const jerseyMesh = scene.getMeshByName("Player_Jersey");
  jerseyMesh.actionManager = new BABYLON.ActionManager(scene);
  jerseyMesh.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, (e) => {
      let childMeshes = localPlayer.getChildMeshes();
      for (let index = 0; index < childMeshes.length; index++) {
        const element = childMeshes[index];
        if (element.name === "Body_primitive1") {
          element.material.albedoColor = BABYLON.Color3.White();
        }
      }
    })
  );
};
