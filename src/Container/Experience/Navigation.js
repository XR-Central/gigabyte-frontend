import * as BABYLON from "babylonjs";
import reticleImg from "../assets/Reticle.png";
import { localPlayer } from "./Player";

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

let targetLocation = null;
export const pointerEvents = (scene, camera) => {
  scene.registerBeforeRender(function () {
    if (targetLocation) {
      if (facePoint(localPlayer.parent, targetLocation) == false) {
        moveToTarget(localPlayer.parent, targetLocation);
      }
    }
  });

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
              targetLocation = new BABYLON.Vector3(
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
              // localPlayer.parent.position = targetLocation;

              break;
            }
          }
          break;
        }
    }
  });
};

// const facePoint = (player, pointToRotateTo) => {
//   const ax = player.position.x;
//   const az = player.position.z;
//   const dx = pointToRotateTo.x - ax;
//   const dz = pointToRotateTo.z - az;

//   const A = -(Math.atan2(dz, dx) + Math.PI / 2);

//   if (!isNaN(A)) {
//     //if(moveVectorNormalized.x < 0) A = A * -1;

//     // calculate both angles in degrees
//     var angleDegrees = Math.round((A * 180) / Math.PI);
//     var playerRotationDegress = Math.round((player.rotation.y * 180) / Math.PI);

//     // calculate the delta
//     var deltaDegrees = playerRotationDegress - angleDegrees;

//     // check what direction to turn to take the shortest turn
//     if (deltaDegrees >= 180) {
//       deltaDegrees = deltaDegrees - 360;
//     } else if (deltaDegrees < -180) {
//       deltaDegrees = deltaDegrees + 360;
//     }
//     var rotationSpeed = Math.round(Math.abs(deltaDegrees) / 8);

//     if (deltaDegrees > 0) {
//       player.rotation.y -= (rotationSpeed * Math.PI) / 180;
//       if (player.rotation.y < -Math.PI) player.rotation.y = Math.PI;
//     }
//     if (deltaDegrees < 0) {
//       player.rotation.y += (rotationSpeed * Math.PI) / 180;
//       if (player.rotation.y > Math.PI) player.rotation.y = -Math.PI;
//     }
//   }
// };

function moveToTarget(objectToMove, pointToMoveTo) {
  var moveVector = pointToMoveTo.subtract(objectToMove.position);
  //console.log(moveVector.length());

  if (moveVector.length() > 0.1) {
    moveVector = moveVector.normalize();
    moveVector = moveVector.scale(0.08);
    objectToMove.moveWithCollisions(moveVector);
  } else {
    targetLocation = null;
  }
}

function facePoint(rotatingObject, pointToRotateTo) {
  // a directional vector from one object to the other one
  var direction = pointToRotateTo.subtract(rotatingObject.position);

  var v1 = new BABYLON.Vector3(0, 0, 1);
  var v2 = direction;

  // calculate the angle for the new direction
  var angle = Math.acos(BABYLON.Vector3.Dot(v1, v2.normalize()));
  if (direction.x < 0) angle = angle * -1;

  // calculate both angles in degrees
  var angleDegrees = Math.round((angle * 180) / Math.PI);
  var playerRotationDegrees = Math.round(
    (rotatingObject.rotation.y * 180) / Math.PI
  );

  // calculate the delta
  var deltaDegrees = playerRotationDegrees - angleDegrees + 180;

  // check which direction to turn to take the shortest turn
  if (deltaDegrees > 180) {
    deltaDegrees = deltaDegrees - 360;
  } else if (deltaDegrees < -180) {
    deltaDegrees = deltaDegrees + 360;
  }

  // rotate until the difference between the object angle and the target angle is no more than 3 degrees
  if (Math.abs(deltaDegrees) > 3) {
    var rotationSpeed = Math.round(Math.abs(deltaDegrees));

    if (deltaDegrees > 0) {
      rotatingObject.rotation.y -= (rotationSpeed * Math.PI) / 180;
      if (rotatingObject.rotation.y < -Math.PI) {
        rotatingObject.rotation.y = Math.PI;
      }
    }
    if (deltaDegrees < 0) {
      rotatingObject.rotation.y += (rotationSpeed * Math.PI) / 180;
      if (rotatingObject.rotation.y > Math.PI) {
        rotatingObject.rotation.y = -Math.PI;
      }
    }
    // return true since the rotation is in progress
    return true;
  } else {
    // return false since no rotation needed to be done
    return false;
  }
}
