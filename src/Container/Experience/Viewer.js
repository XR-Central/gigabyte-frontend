import React, { Component } from "react";
import * as BABYLON from "babylonjs";
import "babylonjs-loaders";

import Stadium from "../../assets/Stadium1.glb";
import Lounge from "../../assets/Gigabyte Experience Lounge.glb";
import FanZone from "../../assets/MeetGreet.glb";

import BabylonScene from "./Scene";
import type { SceneEventArgs } from "./Scene";

import { store } from "../../redux/redux";

import { enableNavigation, pointerEvents } from "./Navigation";
import { addWaterShader } from "./MaterialCustomizer";
import {
  currentPlayerHeight,
  inputController,
  keyboardEvents,
  localPlayer,
  spawnLocalPlayer,
} from "./Player";
import { setUpButtons, spawnJerseyButtons, switchZone } from "./Interaction";

export let loadedAnimations;
export let assetContainersHolder = [];

type Props = {
  setisLoading: any,
};

class Viewer extends Component<Props, {}> {
  constructor(props) {
    super(props);

    this.canvas = "";
    this.engine = "";
    this.scene = "";
    this.camera = "";
    this.light = "";

    this.state = {};
  }

  onSceneMount = (e: SceneEventArgs) => {
    const { canvas, scene, engine } = e;
    this.canvas = canvas;
    this.engine = engine;
    this.scene = scene;
    this.setupCamera();
    this.setupLights();
    this.setupStudio();
    engine.hideLoadingUI();
    this.props.setisLoading(true);

    document.addEventListener("keypress", (e) => {
      if (e.key === "f") {
        switchZone("FanZone");
      }
      if (e.key === "l") {
        switchZone("Lounge");
      }
      if (e.key === "q") {
        switchZone("Stadium");
      }
    });

    engine.runRenderLoop(() => {
      if (scene) {
        // this.camera.radius = 5;
        inputController(this.camera, scene);
        scene.render();
      }
    });
  };

  setupCamera = () => {
    this.camera = new BABYLON.ArcRotateCamera(
      "Camera",
      1.57,
      1.3,
      5,
      new BABYLON.Vector3(-5, 10, 250),
      this.scene
    );
    this.camera.attachControl(this.canvas, true);
    this.camera.checkCollisions = true;
    // this.camera.inputs.remove(this.camera.inputs.attached.keyboard);
    this.camera.fov = 1;
    this.camera.minZ = 0;
    this.camera.position = new BABYLON.Vector3(-5, 10, 250);

    this.camera.upperRadiusLimit = 5;
    this.camera.lowerRadiusLimit = 0;
    // this.scene.enablePhysics(null, new BABYLON.CannonJSPlugin());

    //Enable WASD keys for Free Camera
    // this.camera.keysUp.push(87); // "w"
    // this.camera.keysLeft.push(65); // "a"
    // this.camera.keysDown.push(83); // "s"
    // this.camera.keysRight.push(68); // "d"
  };

  setupLights = () => {
    const light = new BABYLON.HemisphericLight(
      "light1",
      new BABYLON.Vector3(0, 1, 0),
      this.scene
    );
    light.intensity = 0.7;

    var envTex = new BABYLON.CubeTexture(
      "https://playground.babylonjs.com/textures/environment.env",
      this.scene
    );
    this.scene.createDefaultSkybox(envTex, true, 10000);
  };

  setupStudio = () => {
    BABYLON.SceneLoader.LoadAssetContainerAsync(
      Stadium,
      "",
      this.scene,
<<<<<<< HEAD
      (evt) => {
        console.log((evt.loaded / 30481528) * 100);
        // this.props.setLoadingPercent(false);
      }
=======
      (evt) => {}
>>>>>>> 7d66da9fd5a131c6163c6fd1dadc1d258f98dbf2
    ).then((assetContainer) => {
      assetContainersHolder.push({
        name: "Stadium",
        assetContainer: assetContainer,
        cameraPosition: new BABYLON.Vector3(-5, 10, 250),
        cameraRotation: new BABYLON.Vector3(0, Math.PI, 0),
        cameraAlpha: 1.57,
        cameraBeta: 1.3,
        localPlayerPosition: new BABYLON.Vector3(-5, 7.2, 250),
        localPlayerRotation: new BABYLON.Vector3.Zero(),
      });
      enableNavigation(assetContainer);
      spawnLocalPlayer(
        store.getState().UserReducer.userData.UUID,
        this.camera,
        this.scene
      );
      assetContainer.addAllToScene();
      pointerEvents(this.scene, this.camera);
      addWaterShader(this.scene);
      // joinRoom(this.camera, this.scene, {});
      setUpButtons(this.scene);
      keyboardEvents(this.scene);
      spawnJerseyButtons(this.scene);
      this.setupLounge();
      this.setupFanZone();
      this.props.setisLoading(false);
    });
  };

  setupLounge = () => {
    BABYLON.SceneLoader.LoadAssetContainerAsync(
      Lounge,
      "",
      this.scene,
      () => {}
    ).then((loungeAssetContainer) => {
      enableNavigation(loungeAssetContainer);

      assetContainersHolder.push({
        name: "Lounge",
        assetContainer: loungeAssetContainer,

        localPlayerPosition: new BABYLON.Vector3(-0.34, 1.2, 21),
        localPlayerRotation: new BABYLON.Vector3(0, 0.12, 0),
      });
    });
  };

  setupFanZone = () => {
    BABYLON.SceneLoader.LoadAssetContainerAsync(
      FanZone,
      "",
      this.scene,
      () => {}
    ).then((fanzoneAssetContainer) => {
      enableNavigation(fanzoneAssetContainer);

      assetContainersHolder.push({
        name: "FanZone",
        assetContainer: fanzoneAssetContainer,
        localPlayerPosition: new BABYLON.Vector3(0, 1.3, 3),
        localPlayerRotation: new BABYLON.Vector3.Zero(),
      });
    });
  };

  render() {
    return (
      <>
        <BabylonScene id="studio" onSceneMount={this.onSceneMount} />
      </>
    );
  }
}

export default Viewer;
