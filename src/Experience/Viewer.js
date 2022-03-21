import React, { Component } from "react";
import * as BABYLON from "babylonjs";
import "babylonjs-loaders";

import ReticleTexture from "../assets/Reticle.png";
import mainModel from "../assets/Stadium_Outer2.glb";

import BabylonScene from "./Scene";
import type { SceneEventArgs } from "./Scene";

import {
  enableNavigation,
  loadReticle,
  pointerEvents,
  reticle,
} from "./Navigation";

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
    this.setupAssetContainer();
    this.setupStudio();
    engine.hideLoadingUI();

    // scene.debugLayer.show();

    // pointerEvents(scene, this.camera, reticle);

    engine.runRenderLoop(() => {
      if (scene) {
        scene.render();
      }
    });
  };

  setupCamera = () => {
    this.camera = new BABYLON.FreeCamera(
      "Camera",
      new BABYLON.Vector3(-5, 10, 250),
      this.scene
    );
    this.camera.attachControl(this.canvas, true);
    this.camera.rotation = new BABYLON.Vector3(0, Math.PI, 0);
    // this.camera.inputs.remove(this.camera.inputs.attached.keyboard);
    this.camera.fov = 1;
    this.camera.minZ = 0;

    //Enable WASD keys for Free Camera
    this.camera.keysUp.push(87); // "w"
    this.camera.keysLeft.push(65); // "a"
    this.camera.keysDown.push(83); // "s"
    this.camera.keysRight.push(68); // "d"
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

  setupAssetContainer = () => {
    this.assetContainer = new BABYLON.AssetContainer(this.scene);
  };

  setupStudio = () => {
    BABYLON.SceneLoader.LoadAssetContainerAsync(
      mainModel,
      "",
      this.scene,
      () => {
        console.log("loading");
      }
    ).then((assetContainer) => {
      console.log(assetContainer);
      assetContainer.addAllToScene();
    });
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
