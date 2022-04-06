import * as BABYLON from "babylonjs";
import reticleImg from "../assets/Reticle.png";
import { facePoint, localPlayer } from "./Player";

export const enableNavigation = (assetContainer) => {
  for (
    let index = 0;
    index < assetContainer.meshes[0]._children.length;
    index++
  ) {
    const element = assetContainer.meshes[0]._children[index];
    if (element.name === "navmesh") {
      element.checkCollisions = true;
      element.metadata.tag = "navigationFloor";
      element.enablePointerMoveEvents = true;
    } else if (element.name === "collider") {
      element.checkCollisions = true;
      element.isPickable = false;
    }
  }
};

const loadReticle = (scene, camera) => {
  const reticle = new BABYLON.MeshBuilder.CreateDisc(
    "reticle",
    {
      radius: 0.5,
      sideOrientation: BABYLON.Mesh.DOUBLESIDE,
    },
    scene
  );
  reticle.isPickable = false;
  reticle.rotation.set(Math.PI / 2, camera.rotation.y, Math.PI);
  const reticleMat = new BABYLON.StandardMaterial("reticleMat", scene);
  const tex = new BABYLON.Texture(reticleImg, scene);
  reticleMat.diffuseTexture = tex;
  reticleMat.emissiveTexture = tex;
  reticleMat.opacityTexture = tex;
  reticle.material = reticleMat;

  return reticle;
};

export const pointerEvents = (scene, camera) => {
  const reticle = loadReticle(scene, camera);
  scene.onPointerObservable.add((pointerInfo) => {
    switch (pointerInfo.type) {
      case BABYLON.PointerEventTypes.POINTERMOVE:
        reticle.isVisible = false;
        if (pointerInfo.pickInfo.pickedMesh) {
          switch (pointerInfo.pickInfo.pickedMesh.name) {
            case "navmesh": {
              if (reticle) {
                reticle.isVisible = true;
                reticle.position = new BABYLON.Vector3(
                  pointerInfo.pickInfo.pickedPoint.x,
                  pointerInfo.pickInfo.pickedPoint.y + 0.2,
                  pointerInfo.pickInfo.pickedPoint.z
                );
              }
              break;
            }
          }
          break;
        }

      case BABYLON.PointerEventTypes.POINTERTAP:
        if (pointerInfo.pickInfo.pickedMesh) {
          switch (pointerInfo.pickInfo.pickedMesh.name) {
            case "navmesh": {
              const targetLocation = new BABYLON.Vector3(
                pointerInfo.pickInfo.pickedPoint.x,
                localPlayer.parent.position.y,
                pointerInfo.pickInfo.pickedPoint.z
              );

              // var cameraForwardRayPosition = camera.getForwardRay().direction;
              // var cameraForwardRayPositionWithoutY = new BABYLON.Vector3(
              //   -cameraForwardRayPosition.x,
              //   0,
              //   -cameraForwardRayPosition.z
              // );
              // localPlayer.parent.lookAt(
              //   localPlayer.parent.position.add(
              //     cameraForwardRayPositionWithoutY
              //   ),
              //   0,
              //   0,
              //   0
              // );
              ///asdadadasdasd
              // BABYLON.Animation.CreateAndStartAnimation(
              //   "Movement",
              //   localPlayer.parent,
              //   "position",
              //   50,
              //   60,
              //   localPlayer.parent.position,
              //   targetLocation,
              //   BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT,
              //   undefined
              // );

              localPlayer.parent.position = targetLocation;
              facePoint(localPlayer.parent, targetLocation);

              break;
            }
          }
          break;
        }
    }
  });
};
