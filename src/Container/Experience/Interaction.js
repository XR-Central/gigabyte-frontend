import * as BABYLON from "babylonjs";
import { store } from "../../redux/redux";

import expZone from "../assets/expZoneButton.png";
import { assetContainersHolder } from "./Viewer";

export const setUpButtons = (scene) => {
  const expZoneButton = new BABYLON.MeshBuilder.CreatePlane(
    "expZoneButton",
    {},
    scene
  );
  expZoneButton.position = new BABYLON.Vector3(-8, 12, -126);
  expZoneButton.rotation.y = Math.PI;
  expZoneButton.scaling = new BABYLON.Vector3(35, 5, 1);

  const mat = new BABYLON.PBRMaterial("expZoneButton", scene);
  mat.albedoTexture = new BABYLON.Texture(expZone, scene);
  mat.unlit = true;
  expZoneButton.material = mat;

  expZoneButton.actionManager = new BABYLON.ActionManager(scene);
  expZoneButton.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPointerOverTrigger,
      function (evt) {
        expZoneButton.scaling = new BABYLON.Vector3(36, 5.5, 1.2);
      }
    )
  );
  //
  expZoneButton.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPointerOutTrigger,
      function (evt) {
        expZoneButton.scaling = new BABYLON.Vector3(35, 5, 1);
      }
    )
  );
  //
  expZoneButton.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPickTrigger,
      function (evt) {
        switchZone("Lounge");
      }
    )
  );
};

export const switchZone = (zoneName) => {
  for (let index = 0; index < assetContainersHolder.length; index++) {
    const element = assetContainersHolder[index];
    if (element.name === zoneName) {
      assetContainersHolder.forEach((container) => {
        container.assetContainer.removeAllFromScene();
      });
      element.assetContainer.addAllToScene();

      //   element.assetContainer.scene.cameras[0].position = element.cameraPosition;
      //   element.assetContainer.scene.cameras[0].rotation = element.cameraRotation;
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
