import * as BABYLON from "babylonjs";

export let reticle = null;

export const enableNavigation = (assetContainer) => {
  for (
    let index = 0;
    index < assetContainer.meshes[0]._children.length;
    index++
  ) {
    const element = assetContainer.meshes[0]._children[index];
    if (element.name === "navmesh") {
      element.metadata.tag = "navigationFloor";
      element.enablePointerMoveEvents = true;
    } else if (element.name === "collider") {
      element.checkCollisions = true;
      element.isPickable = false;
    }
  }
};

export const loadReticle = (assetManager, reticleTexture, scene, camera) => {
  // const textureTask = assetManager.addTextureTask(
  //   "reticle",
  //   reticleTexture,
  //   ""
  // );
  // textureTask.onSuccess = (task) => {
  //   reticle = new BABYLON.MeshBuilder.CreateDisc(
  //     "reticle",
  //     {
  //       radius: 0.5,
  //       sideOrientation: BABYLON.Mesh.DOUBLESIDE,
  //     },
  //     scene
  //   );
  //   reticle.isPickable = false;
  //   reticle.rotation.set(Math.PI / 2, camera.rotation.y, Math.PI);
  //   const reticleMat = new BABYLON.StandardMaterial("reticleMat", scene);
  //   reticleMat.diffuseTexture = task.texture;
  //   reticleMat.emissiveTexture = task.texture;
  //   reticleMat.opacityTexture = task.texture;
  //   reticle.material = reticleMat;
  // };
  // textureTask.onError = (task) => {
  //   console.log(task);
  // };
};

export const pointerEvents = (scene, camera, reticle) => {
  scene.onPointerObservable.add((pointerInfo) => {
    switch (pointerInfo.type) {
      case BABYLON.PointerEventTypes.POINTERMOVE:
        reticle.isVisible = false;
        if (pointerInfo.pickInfo.pickedMesh) {
          switch (pointerInfo.pickInfo.pickedMesh.name) {
            case "navigationFloor": {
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
            case "navigationFloor": {
              const targetLocation = new BABYLON.Vector3(
                pointerInfo.pickInfo.pickedPoint.x,
                camera.position.y,
                pointerInfo.pickInfo.pickedPoint.z
              );

              // var cameraForwardRayPosition = camera.getForwardRay().direction;
              // var cameraForwardRayPositionWithoutY = new BABYLON.Vector3(
              //   cameraForwardRayPosition.x,
              //   0,
              //   cameraForwardRayPosition.z
              // );
              // user._children[0].lookAt(
              //   user._children[0].position.add(
              //     cameraForwardRayPositionWithoutY
              //   ),
              //   0,
              //   0,
              //   0
              // );
              BABYLON.Animation.CreateAndStartAnimation(
                "Movement",
                camera,
                "position",
                50,
                60,
                camera.position,
                targetLocation,
                BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT,
                undefined
              );
              break;
            }
          }
          break;
        }
    }
  });
};
