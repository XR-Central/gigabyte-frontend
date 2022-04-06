import * as BABYLON from "babylonjs";

import expZone from "../assets/expZoneButton.png";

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
        console.log("entering");
        expZoneButton.scaling = new BABYLON.Vector3(37, 7, 2);
      }
    )
  );
  //
  expZoneButton.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPointerOutTrigger,
      function (evt) {
        console.log("exiting");
        expZoneButton.scaling = new BABYLON.Vector3(35, 5, 1);
      }
    )
  );
};
