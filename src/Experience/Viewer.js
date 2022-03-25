import React, { Component } from "react";
import * as BABYLON from "babylonjs";
import "babylonjs-loaders";
import * as GUI from "babylonjs-gui";

import Avatar from "../assets/2 in 1 animation.glb";

import ReticleTexture from "../assets/Reticle.png";
import Stadium from "../assets/Stadium_Outer2.glb";
import Lounge from "../assets/Gigabyte Experience Lounge_Baked.glb";
import FanZone from "../assets/MeetGreet.glb";

import BabylonScene from "./Scene";
import type { SceneEventArgs } from "./Scene";

import { enableNavigation, pointerEvents } from "./Navigation";
import { addWaterShader } from "./MaterialCustomizer";
import {
  inputController,
  keyboardEvents,
  localPlayer,
  spawnLocalPlayer,
} from "./Player";

export let loadedAnimations;

type Props = {};

class Viewer extends Component<Props, {}> {
  constructor(props) {
    super(props);

    this.canvas = "";
    this.engine = "";
    this.scene = "";
    this.camera = "";
    this.light = "";
    this.assetContainer = [];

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
    this.extractAnimations();
    engine.hideLoadingUI();

    document.addEventListener("keypress", (e) => {
      if (e.key === "f") {
        this.switchZone("FanZone");
      }
      if (e.key === "l") {
        this.switchZone("Lounge");
      }
      if (e.key === "q") {
        this.switchZone("Stadium");
      }
    });

    // scene.debugLayer.show();

    engine.runRenderLoop(() => {
      if (scene) {
        inputController(this.camera);
        scene.render();
      }
    });
  };

  setupCamera = () => {
    this.camera = new BABYLON.FollowCamera(
      "Camera",
      new BABYLON.Vector3(0, 0, 0),
      this.scene
    );
    this.camera.attachControl(this.canvas, true);
    this.camera.fov = 1;
    this.camera.radius = 5;

    // The goal height of camera above local origin (centre) of target
    this.camera.heightOffset = 2;

    // The goal rotation of camera around local origin (centre) of target in x y plane
    this.camera.rotationOffset = 0;

    //Acceleration of camera in moving from current to goal position
    this.camera.cameraAcceleration = 0.1;

    //The speed at which acceleration is halted
    this.camera.maxCameraSpeed = 10;
    this.camera.lowerRadiusLimit = 5;
    this.camera.upperRadiusLimit = 5;
    this.camera.lowerRotationOffsetLimit = 0;
    this.camera.upperRotationOffsetLimit = 0;
    this.camera.lowerHeightOffsetLimit = 2;
    this.camera.upperHeightOffsetLimit = 2;
    // this.camera.inputs.remove(this.camera.inputs.attached.keyboard);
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
      () => {}
    ).then((assetContainer) => {
      this.assetContainer.push({
        name: "Stadium",
        assetContainer: assetContainer,
        cameraPosition: new BABYLON.Vector3(-5, 10, 250),
        cameraRotation: new BABYLON.Vector3(0, Math.PI, 0),
      });
      enableNavigation(assetContainer);
      spawnLocalPlayer("Me", this.camera, this.scene);
      assetContainer.addAllToScene();
      pointerEvents(this.scene, this.camera);
      addWaterShader(this.scene);
      keyboardEvents(this.scene);
      this.setupLounge();
      this.setupFanZone();
      this.createSelfieButton();
    });
  };

  setupLounge = () => {
    BABYLON.SceneLoader.LoadAssetContainerAsync(
      Lounge,
      "",
      this.scene,
      () => {}
    ).then((loungeAssetContainer) => {
      this.assetContainer.push({
        name: "Lounge",
        assetContainer: loungeAssetContainer,
        cameraPosition: new BABYLON.Vector3(0, 3, 15),
        cameraRotation: new BABYLON.Vector3(0, Math.PI, 0),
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
      this.assetContainer.push({
        name: "FanZone",
        assetContainer: fanzoneAssetContainer,
        cameraPosition: new BABYLON.Vector3(0, 3, 0),
        cameraRotation: new BABYLON.Vector3(0, Math.PI / 2, 0),
      });
      console.log(this.assetContainer);
    });
  };

  switchZone = (zoneName) => {
    for (let index = 0; index < this.assetContainer.length; index++) {
      const element = this.assetContainer[index];
      if (element.name === zoneName) {
        element.assetContainer.addAllToScene();
        element.assetContainer.scene.cameras[0].position =
          element.cameraPosition;
        element.assetContainer.scene.cameras[0].rotation =
          element.cameraRotation;
      } else {
        element.assetContainer.removeAllFromScene();
      }
    }
  };

  extractAnimations = () => {
    BABYLON.SceneLoader.ImportMesh(
      "",
      Avatar,
      "",
      this.scene,
      (loadedMeshes, undefined, skeleton, animationGroup) => {
        loadedMeshes[0].setEnabled(false);
        loadedAnimations = animationGroup;
      }
    );
  };

  takeSelfie = (selfieBTN) => {
    BABYLON.ScreenshotTools.CreateScreenshot(
      this.engine,
      this.camera,
      {
        width: this.engine.getRenderWidth(),
        height: this.engine.getRenderHeight(),
      },
      (selfie) => {
        this.download(selfie, "selfie.png");
        selfieBTN.isVisible = true;
      }
    );
    // }).then((selfie) => {
    //   console.log(selfie);
    //   const blob = selfie.substr(selfie.indexOf(", ") + 1);
    //   var img = document.createElement("img");
    //   img.src = selfie;
    //   BABYLON.Tools.ToBlob(img, (blob) => {
    //     console.log(blob);
    //     // BABYLON.Tools.Download(blob, "selfie.png");
    //   });

    //   document.body.appendChild(img);
    // });
  };

  createSelfieButton = () => {
    var advancedTexture = GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
    var selfieBTN = GUI.Button.CreateSimpleButton("selfieBTN", "Take Selfie");
    selfieBTN.width = "150px";
    selfieBTN.height = "40px";
    selfieBTN.color = "white";
    selfieBTN.cornerRadius = 20;
    selfieBTN.background = "green";
    selfieBTN.verticalAlignment = GUI.Control.VERTICAL_ALIGNMENT_TOP;
    selfieBTN.horizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
    selfieBTN.onPointerUpObservable.add(() => {
      selfieBTN.isVisible = false;
      setTimeout(() => {
        this.takeSelfie(selfieBTN);
      }, 2000);
    });
    advancedTexture.addControl(selfieBTN);
  };

  download = (dataurl, filename) => {
    const link = document.createElement("a");
    link.href = dataurl;
    link.download = filename;
    link.click();
  };

  render() {
    return (
      <>
        <BabylonScene onSceneMount={this.onSceneMount} />
      </>
    );
  }
}

export default Viewer;
