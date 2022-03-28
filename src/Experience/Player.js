import * as BABYLON from "babylonjs";
import StaticAvatar from "../assets/Mail_Suit.glb";
import { animPlayed } from "./Network";
import { loadedAnimations } from "./Viewer";

export const spawnLocalPlayer = (name, parent, scene) => {
  BABYLON.SceneLoader.ImportMeshAsync("", StaticAvatar, "", scene, null).then(
    (loadedMesh) => {
      let secondSkeleton = loadedMesh.skeletons[0];

      let rootMesh = loadedMesh.meshes[0];
      console.log(loadedMesh);
      rootMesh.parent = parent;
      rootMesh.name = "em";
      rootMesh.position = new BABYLON.Vector3(-2, 0, 5);
      let i = -1;

      //onkeyPressChangeAnium
      document.addEventListener("keypress", (e) => {
        if (e.key === "i") {
          i++;
          if (i >= 5) {
            i = 0;
          }
          switchAnimation(secondSkeleton, i);
        }
      });
    }
  );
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
  animPlayed("testid", "FirstRoom", animIndex);
  skeleton["animPlaying"] = cloneAnim;

  cloneAnim.onAnimationGroupEndObservable.add(() => {
    cloneAnim.dispose();
  });
}
