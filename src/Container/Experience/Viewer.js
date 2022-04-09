import React, { Component } from "react";
import * as BABYLON from "babylonjs";
import "babylonjs-loaders";

import Stadium from "../../assets/Stadium.glb";
import Lounge from "../../assets/Experience Lounge.glb";
import FanZone from "../../assets/meetngreet1.glb";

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
import {
  setUpButtons,
  setupStadiumButton,
  setVideo,
  spawnJerseyButtons,
  switchZone,
} from "./Interaction";

import fanZoneVideo from "../assets/Lsg Fan Zone Video.webm";
import aorusVideo from "../assets/Aorus Zingle.mp4";
import gigabyteVideo from "../assets/Gigabyte  Zingle.mp4";
import { UPDATE_ZONE } from "../../redux/actions/userDataAction";
import { joinChat, LeaveChat } from "../../Agora/AgoraChatService/agoraChat";
import {
  joinCall,
  leaveCall,
} from "../../Agora/AgoraVideoService/agoraVideoService";

export let assetContainersHolder = [];
const localPlayerMaxHeight = 7.2;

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
    this.zoneCallJoined = false;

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
      () => {}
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
      const stadiumButtonMesh = loungeAssetContainer.meshes.find(
        (x) => x.name === "Enter Stadium Button"
      );
      setupStadiumButton(stadiumButtonMesh, this.scene);
      //video
      let videoPlane = loungeAssetContainer.meshes.find(
        (x) => x.name === "Landscape_02"
      );
      setVideo(videoPlane, gigabyteVideo, this.scene);
      videoPlane = loungeAssetContainer.meshes.find(
        (x) => x.name === "Landscape_03"
      );
      setVideo(videoPlane, aorusVideo, this.scene);
      //videos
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

      //video
      let videoPlane = fanzoneAssetContainer.meshes.find(
        (x) => x.name === "Screen_A"
      );
      setVideo(videoPlane, fanZoneVideo, this.scene);
      //videos
    });
  };

  startAnimation = (animName) => {
    for (let index = 0; index < localPlayer.animations.length; index++) {
      const element = localPlayer.animations[index];
      if (element.name === animName) {
        element.play(false);
        element.onAnimationGroupEndObservable.add(() => {
          localPlayer.animations[0].play(true);
        });
      } else {
        element.stop();
      }
    }
  };

  switchZone = async (zoneName, setdisplayMessages) => {
    store.dispatch(UPDATE_ZONE(zoneName));
    if (zoneName == "Fan Zone") {
      LeaveChat();
      setdisplayMessages([]);
      await joinChat("FanZone");
      await joinCall("FanZone");
      this.zoneCallJoined = true;
    } else if (this.zoneCallJoined) {
      const roomid = store.getState().UserReducer.userData.Room_Id;
      await leaveCall();
      await LeaveChat();
      setdisplayMessages([]);
      await joinChat(roomid);
      this.zoneCallJoined = false;
    }
    for (let index = 0; index < assetContainersHolder.length; index++) {
      const element = assetContainersHolder[index];
      if (element.name === zoneName) {
        assetContainersHolder.forEach((container) => {
          container.assetContainer.removeAllFromScene();
          container.assetContainer.transformNodes.forEach((node) => {
            if (node.name === "btnHolder") {
              node.setEnabled(false);
            }
          });
        });

        element.assetContainer.addAllToScene();
        element.assetContainer.transformNodes.forEach((node) => {
          if (node.name === "btnHolder") {
            node.setEnabled(true);
          }
        });
        localPlayerMaxHeight = element.localPlayerMaxHeight;
        element.assetContainer.scene.cameras[0].alpha = 1.57;
        element.assetContainer.scene.cameras[0].beta = 1.33;
        element.assetContainer.scene.getMeshByName(
          store.getState().UserReducer.userData.UUID
        ).position = element.localPlayerPosition;
        element.assetContainer.scene.getMeshByName(
          store.getState().UserReducer.userData.UUID
        ).rotation = element.localPlayerRotation;

        return;
      }
    }
  };

  switchCam = () => {
    if (this.props.perspectiveChange === true) {
      this.scene.activeCamera = this.freeCamera;
      this.freeCamera.position = new BABYLON.Vector3(0, 1, 0);
      this.freeCamera.rotation = new BABYLON.Vector3(0, Math.PI, 0);
    } else {
      this.scene.activeCamera = this.camera;
    }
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
