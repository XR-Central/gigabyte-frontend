import React, { Component } from "react";
import * as BABYLON from "babylonjs";
import "babylonjs-loaders";

import BabylonScene from "./Scene";
import type { SceneEventArgs } from "./Scene";
import { SceneLoader } from "babylonjs";
import { joinChat } from "../Agora/AgoraChatService/agoraChat";

type Props = {};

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
    engine.hideLoadingUI();
    joinChat();
    engine.runRenderLoop(() => {
      if (scene) {
        scene.render();
      }
    });
  };

  setupCamera = () => {
    this.scene.debugLayer.show();
    this.camera = new BABYLON.FreeCamera(
      "Camera",
      BABYLON.Vector3.Zero(),
      this.scene
    );
    this.camera.attachControl(this.canvas, true);
    this.camera.rotation = new BABYLON.Vector3(0, -Math.PI / 2, 0);
    this.camera.inputs.remove(this.camera.inputs.attached.keyboard);
    this.camera.fov = 1;
    this.camera.minZ = 0;
  };

  setupLights = () => {
    const light = new BABYLON.HemisphericLight(
      "light1",
      new BABYLON.Vector3(0, 1, 0),
      this.scene
    );
    light.intensity = 0.7;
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
