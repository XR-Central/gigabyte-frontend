import * as BABYLON from "babylonjs";
import { store } from "../../redux/redux";
import Avatar from "../assets/animatedModel1.glb";
import { stopNavigation } from "./Navigation";

import jerseyTexture from "../assets/jerseyTexture.png";

import { loadedAnimations } from "./Viewer";
import { joinRoom } from "./Network";
import * as GUI from "babylonjs-gui";

var inputMap = {};

export let importedanimationGroups = [];

export let localPlayer;

export const spawnLocalPlayer = (name, camera, scene) => {
  BABYLON.SceneLoader.ImportMeshAsync("", Avatar, "", scene, null).then(
    (loadedMesh) => {
      //set config
      const avatarConfig = store.getState().AvatarReducer;

      let secondSkeleton = loadedMesh.skeletons[0];

      localPlayer = loadedMesh.meshes[0];
      importedanimationGroups = loadedMesh.animationGroups;
      localPlayer.animations.push(...importedanimationGroups);
      localPlayer.animations[3].play(true);
      setCharacter(localPlayer, avatarConfig);

      //joinRoom
      joinRoom(scene, avatarConfig);

      localPlayer.scaling = new BABYLON.Vector3(0.1, 0.1, -0.1);
      localPlayer.name = "me";
      addNamePlate("Me", localPlayer, scene, true);
      localPlayer.rotation = new BABYLON.Vector3.Zero();
      const colliderMesh = BABYLON.MeshBuilder.CreateCapsule(name, {}, scene);
      colliderMesh.checkCollisions = true;
      colliderMesh.isVisible = false;
      colliderMesh.position = new BABYLON.Vector3(-5, 7.2, 250);
      colliderMesh.scaling = new BABYLON.Vector3(2, 2.5, 2);
      colliderMesh.addChild(localPlayer);
      localPlayer.position = new BABYLON.Vector3(0, -0.48, 0);
      scene.debugLayer.show();

      camera.lockedTarget = colliderMesh;
      camera.radius = 5;
      camera.alpha = 1.571;
      camera.beta = 1.3;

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
          if (e.key === "w") {
            stopNavigation();
            startRunning(localPlayer, runningAnim, idleAnim, scene);
          }
        });
        document.addEventListener("keyup", (e) => {
          if (e.key === "w") stopRunning(localPlayer, runningAnim, idleAnim);
        });
      }

      spawnJerseyButtons(scene);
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

export const addNamePlate = (name, parent, scene, isLocalUser) => {
  var groundWidth = 1;
  var groundHeight = 1;

  var namePlate = BABYLON.MeshBuilder.CreatePlane(
    "namePlate",
    {
      width: groundWidth,
      height: groundHeight,
      sideOrientation: BABYLON.Mesh.DOUBLESIDE,
    },
    scene
  );
  namePlate.isPickable = false;

  //Adding VideoCircle
  const videoDisc = BABYLON.MeshBuilder.CreateDisc(
    "videoPlane",
    { radius: 50 },
    scene
  );

  const children = parent.getChildTransformNodes();
  children.forEach((headRef) => {
    if (headRef.name === "mixamorig:HeadTop_End") {
      namePlate.setParent(headRef);
      videoDisc.setParent(headRef);
    }
  });

  videoDisc.position = new BABYLON.Vector3(0, -720, 0);
  videoDisc.rotation = BABYLON.Vector3.Zero();
  videoDisc.scaling = new BABYLON.Vector3(8, -8, 8);
  videoDisc.billboardMode = BABYLON.Mesh.BILLBOARDMODE_ALL;
  // videoDisc.setEnabled(false);

  namePlate.position = new BABYLON.Vector3(0, -150, 0);
  namePlate.rotation = new BABYLON.Vector3(0, Math.PI, Math.PI);
  namePlate.scaling = new BABYLON.Vector3(800, 300, 400);

  //Create dynamic texture
  var advanceTexture = new GUI.AdvancedDynamicTexture.CreateForMesh(
    namePlate,
    400,
    150,
    false,
    null,
    true
  );

  var panel = new GUI.Rectangle("name");
  panel.background = "#FFFFFF";
  panel.color = "#FFFFFF";
  panel.cornerRadius = 10;
  panel.height = "60%";
  panel.width = "78%";
  panel.clipChildren = false;
  panel.thickness = 4;
  panel.verticalAlignment = 0;
  panel.horizontalAlignment = 0;
  if (isLocalUser) {
    panel.horizontalAlignment = 2;
  }

  advanceTexture.addControl(panel);
  var textBlock = new GUI.TextBlock("name", name);
  textBlock.resizeToFit = true;
  textBlock.fontSize = "45px";
  textBlock.color = "#2B528A";
  textBlock.textWrapping = 2;
  textBlock.width = "90%";
  panel.addControl(textBlock);

  // const muteEllipse = new GUI.Ellipse("MicStatus");
  // if (isLocalUser) {
  //   muteEllipse.isVisible = false;
  // }
  // muteEllipse.width = "80px";
  // muteEllipse.height = "80px";
  // muteEllipse.horizontalAlignment = 1;
  // muteEllipse.verticalAlignment = 0;
  // muteEllipse.top = "7px";
  // muteEllipse.color = "#FFFFFF";
  // muteEllipse.thickness = 4;
  // advanceTexture.addControl(muteEllipse);

  // const muteImg = new GUI.Image("mute", muteButImg);
  // muteImg.width = "100%";
  // muteImg.height = "100%";
  // muteEllipse.addControl(muteImg);

  namePlate.billboardMode = BABYLON.Mesh.BILLBOARDMODE_ALL;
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

export const setCharacter = (rootMesh, avatarConfig) => {
  const meshes = rootMesh._children[0].getChildren();
  meshes.forEach((ch_mesh) => {
    switch (ch_mesh.name.split("_")[0]) {
      case "Hair":
        ch_mesh.setEnabled(false);
        if (ch_mesh.name.split("_")[1] == avatarConfig.Hair) {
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
  if (inputMap["w"] || inputMap["W"]) {
    stopNavigation();
    localPlayer.parent.position.y = localPlayer.parent.position.y;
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
        cameraForwardRayPosition.x * 0.3,
        0,
        cameraForwardRayPosition.z * 0.3
      )
    );
    const runningAnim = scene.getAnimationGroupByName("running");
    runningAnim.play(false);
  }
  if (inputMap["s"] || inputMap["S"]) {
    localPlayer.parent.moveWithCollisions(
      localPlayer.forward.scaleInPlace(-0.3)
    );
  }
};

function switchAnimation(skeleton, animIndex) {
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

const spawnJerseyButtons = async (scene) => {
  await fetch("/jerseyButtons.json").then((response) => {
    response.json().then((data) => {
      console.log(data);
      Object.keys(data).forEach((btn) => {
        console.log(data[btn].position);
        const jerseyBTN = BABYLON.MeshBuilder.CreatePlane(btn, {
          size: 2,
          sideOrientation: BABYLON.Mesh.DOUBLESIDE,
        });

        const jerseyMat = new BABYLON.StandardMaterial("jerseyMat", scene);
        jerseyMat.diffuseTexture = new BABYLON.Texture(jerseyTexture, scene);
        jerseyMat.emissiveColor = BABYLON.Color3.White();
        jerseyBTN.material = jerseyMat;

        jerseyBTN.position = new BABYLON.Vector3(
          data[btn].position.x,
          data[btn].position.y,
          data[btn].position.z
        );

        jerseyBTN.rotation = new BABYLON.Vector3(
          BABYLON.Tools.ToRadians(data[btn].rotation.x),
          BABYLON.Tools.ToRadians(data[btn].rotation.y),
          BABYLON.Tools.ToRadians(data[btn].rotation.z)
        );
        jerseyBTN.actionManager = new BABYLON.ActionManager(scene);
        jerseyBTN.actionManager.registerAction(
          new BABYLON.ExecuteCodeAction(
            BABYLON.ActionManager.OnPickTrigger,
            (e) => {
              console.log(data[e.meshUnderPointer.name].url);
            }
          )
        );
      });
    });
  });
};
