import * as BABYLON from "babylonjs";
import { store } from "../../redux/redux";

import { assetContainersHolder } from "./Viewer";
import { applyJerseyToLocalPlayer, localPlayer } from "./Player";
import { switchJersey } from "./Network";

export const setUpButtons = (expZoneButton, scene) => {
  // const expZoneButton = new BABYLON.MeshBuilder.CreatePlane(
  //   "expZoneButton",
  //   {},
  //   scene
  // );
  // expZoneButton.position = new BABYLON.Vector3(-8, 12, -126);
  // expZoneButton.rotation.y = Math.PI;
  // expZoneButton.scaling = new BABYLON.Vector3(35, 5, 1);

  // const mat = new BABYLON.PBRMaterial("expZoneButton", scene);
  // mat.albedoTexture = new BABYLON.Texture(expZone, scene);
  // mat.unlit = true;
  // expZoneButton.material = mat;

  expZoneButton.actionManager = new BABYLON.ActionManager(scene);
  // expZoneButton.actionManager.registerAction(
  //   new BABYLON.ExecuteCodeAction(
  //     BABYLON.ActionManager.OnPointerOverTrigger,
  //     function (evt) {
  //       expZoneButton.scaling = new BABYLON.Vector3(36, 5.5, 1.2);
  //     }
  //   )
  // );
  // //
  // expZoneButton.actionManager.registerAction(
  //   new BABYLON.ExecuteCodeAction(
  //     BABYLON.ActionManager.OnPointerOutTrigger,
  //     function (evt) {
  //       expZoneButton.scaling = new BABYLON.Vector3(35, 5, 1);
  //     }
  //   )
  // );
  //
  expZoneButton.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPickTrigger,
      function (evt) {
        switchZone("Experience Lounge");
      }
    )
  );
};

export const setupStadiumButton = (plane, scene) => {
  plane.actionManager = new BABYLON.ActionManager(scene);
  // plane.actionManager.registerAction(
  //   new BABYLON.ExecuteCodeAction(
  //     BABYLON.ActionManager.OnPointerOverTrigger,
  //     function (evt) {
  //       plane.scaling = new BABYLON.Vector3(-4.8, -1.07, -1);
  //     }
  //   )
  // );
  // //
  // plane.actionManager.registerAction(
  //   new BABYLON.ExecuteCodeAction(
  //     BABYLON.ActionManager.OnPointerOutTrigger,
  //     function (evt) {
  //       plane.scaling = new BABYLON.Vector3(-4.5, -1, -1);
  //     }
  //   )
  // );
  //
  plane.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPickTrigger,
      function (evt) {
        switchZone("Stadium");
      }
    )
  );
};

export const setVideo = (videoPlane, url, scene) => {
  const videoTex = new BABYLON.VideoTexture(
    "",
    url,
    scene,
    false,
    true,
    BABYLON.VideoTexture.TRILINEAR_SAMPLINGMODE,
    {
      loop: true,
      autoPlay: true,
      autoUpdateTexture: true,
      muted: true,
    }
  );
  videoPlane.material = new BABYLON.PBRMaterial("", scene);
  videoPlane.material.albedoTexture = videoTex;
  videoPlane.material.unlit = true;
};

export const spawnJerseyButtons = async (scene) => {
  const btnHolder = new BABYLON.TransformNode("btnHolder");
  // var hl = new BABYLON.HighlightLayer("hl1", scene);
  await fetch("/jerseyButtons.json").then((response) => {
    response.json().then((data) => {
      Object.keys(data).forEach((btn) => {
        const jerseyBTN = BABYLON.MeshBuilder.CreatePlane(btn, {
          size: 3,
          sideOrientation: BABYLON.Mesh.DOUBLESIDE,
        });
        jerseyBTN.scaling = new BABYLON.Vector3(2, 0.5, 1);

        // hl.addMesh(jerseyBTN, BABYLON.Color3.Green());
        // hl.innerGlow = false;

        jerseyBTN.billboardMode = BABYLON.Mesh.BILLBOARDMODE_ALL;

        const jerseyMat = new BABYLON.StandardMaterial("jerseyMat", scene);
        jerseyMat.diffuseTexture = new BABYLON.Texture(
          "Group 13006.png",
          scene,
          false,
          true
        );
        jerseyMat.opacityTexture = jerseyMat.diffuseTexture;
        jerseyMat.emissiveColor = BABYLON.Color3.White();
        jerseyBTN.material = jerseyMat;

        jerseyBTN.position = new BABYLON.Vector3(
          data[btn].position.x,
          data[btn].position.y,
          data[btn].position.z
        );

        jerseyBTN.actionManager = new BABYLON.ActionManager(scene);
        jerseyBTN.actionManager.registerAction(
          new BABYLON.ExecuteCodeAction(
            BABYLON.ActionManager.OnPickTrigger,
            (e) => {
              applyJerseyToLocalPlayer(
                localPlayer,
                data[e.meshUnderPointer.name].url,
                scene
              );
              switchJersey(data[e.meshUnderPointer.name].url);
            }
          )
        );

        jerseyBTN.parent = btnHolder;
      });
    });
  });

  return btnHolder;
};

const switchZone = (zoneName) => {
  for (let index = 0; index < assetContainersHolder.length; index++) {
    const element = assetContainersHolder[index];
    if (element.name === zoneName) {
      assetContainersHolder.forEach((container) => {
        container.assetContainer.removeAllFromScene();
        container.assetContainer.transformNodes.forEach((node) => {
          if (node.name === "btnHolder") {
            node.setEnabled(false);
          }
        });
      });

      element.assetContainer.addAllToScene();
      element.assetContainer.transformNodes.forEach((node) => {
        if (node.name === "btnHolder") {
          node.setEnabled(true);
        }
      });
      element.assetContainer.scene.cameras[0].alpha = 1.57;
      element.assetContainer.scene.cameras[0].beta = 1.33;
      element.assetContainer.scene.getMeshByName(
        store.getState().UserReducer.userData.UUID
      ).position = element.localPlayerPosition;
      element.assetContainer.scene.getMeshByName(
        store.getState().UserReducer.userData.UUID
      ).rotation = element.localPlayerRotation;

      return;
    }
  }
};
