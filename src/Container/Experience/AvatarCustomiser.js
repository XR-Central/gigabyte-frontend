import React, { Component } from "react";
import * as BABYLON from "babylonjs";
import "babylonjs-loaders";

import BabylonScene from "./Scene";
import type { SceneEventArgs } from "./Scene";
import { SceneLoader } from "babylonjs";
import BaseModel from "../assets/BaseModel.glb";

type Props = {};

class AvatarCustomiser extends Component<Props, {}> {
  constructor(props) {
    super(props);

    this.canvas = "";
    this.engine = "";
    this.scene = "";
    this.camera = "";
    this.light = "";
    this.state = {};
    this.SelectedBeard = "";
    this.SelectedSpecs = "";
    this.SelectedHair = "";
    this.Holder = "";
  }
  onSceneMount = (e: SceneEventArgs) => {
    const { canvas, scene, engine } = e;
    this.canvas = canvas;
    this.engine = engine;
    this.scene = scene;

    this.setupCamera();
    this.setupLights();
    this.loadModel();
    engine.hideLoadingUI();

    engine.runRenderLoop(() => {
      if (scene) {
        scene.render();
      }
    });
  };

  setupCamera = () => {
    this.camera = new BABYLON.FreeCamera(
      "Camera",
      BABYLON.Vector3.Zero(),
      this.scene
    );
    this.camera.rotation = new BABYLON.Vector3(0, -Math.PI / 2, 0);
  };

  setupLights = () => {
    const light = new BABYLON.HemisphericLight(
      "light1",
      new BABYLON.Vector3(0, 1, 0),
      this.scene
    );
    light.intensity = 0.7;
  };

  loadModel = () => {
    SceneLoader.ImportMesh("", BaseModel, "", this.scene, (mesh) => {
      mesh[0].position = new BABYLON.Vector3(-5, -2, 0);
      mesh[0].rotation = new BABYLON.Vector3(0, -Math.PI / 2, 0);
      this.Holder = mesh[0];
    });
  };

  ChangeAttributes = (url, name) => {
    SceneLoader.ImportMesh("", url, "", this.scene, (mesh) => {
      const temp = this.scene.getMeshByName(name);
      if (temp) {
        temp.dispose();
      }
      mesh[1].name = name;
      mesh[1].parent = this.Holder;
      mesh[0].dispose();
    });
  };

  render() {
    return <BabylonScene id="model_Render" onSceneMount={this.onSceneMount} />;
  }
}

export default AvatarCustomiser;
