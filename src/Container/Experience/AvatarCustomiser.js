import React, { Component } from "react";
import * as BABYLON from "babylonjs";
import "babylonjs-loaders";

import BabylonScene from "./Scene";
import type { SceneEventArgs } from "./Scene";
import { SceneLoader } from "babylonjs";
import BaseModel from "../assets/animatedModel1.glb";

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
    this.animationGroups = [];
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
    this.scene.clearColor = BABYLON.Color3.White();
  };

  loadModel = () => {
    SceneLoader.ImportMesh(
      "",
      BaseModel,
      "",
      this.scene,
      (mesh, particleSystems, skeleton, animationGroups) => {
        this.scene.debugLayer.show();
        mesh[0].position = new BABYLON.Vector3(-5, -1.5, 0);
        mesh[0].rotation = new BABYLON.Vector3(0, -Math.PI / 2, 0);
        mesh[0].scaling = new BABYLON.Vector3(0.15, 0.15, -0.2);
        this.animationGroups = animationGroups;
        mesh[0].animations.push(...this.animationGroups);
        mesh[0].animations[3].play(true);
        console.log(mesh);
        const shadow = BABYLON.MeshBuilder.CreateDisc(
          "shadow",
          { radius: 7 },
          this.scene
        );
        shadow.parent = mesh[0];
        shadow.rotation = new BABYLON.Vector3(Math.PI / 2, Math.PI, 0);
        const shadowMat = new BABYLON.StandardMaterial("shadowMat", this.scene);
        shadow.material = shadowMat;
        this.Holder = mesh[0];
        this.resetCharacter();
      }
    );
  };

  resetCharacter = () => {
    const meshes = this.Holder.getChildMeshes();
    meshes.forEach((ch_mesh) => {
      switch (ch_mesh.name.split("_")[0]) {
        case "Hair":
          ch_mesh.setEnabled(false);
          break;
        case "Top":
          ch_mesh.setEnabled(false);
          break;
        case "Bottom":
          ch_mesh.setEnabled(false);
          break;
        case "Eyeglass":
          ch_mesh.setEnabled(false);
          break;
        case "Beard":
          ch_mesh.setEnabled(false);
          break;
      }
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
