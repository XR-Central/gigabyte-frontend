import React, { Component } from "react";
import * as BABYLON from "babylonjs";
import "babylonjs-loaders";

import Stadium from "../../assets/Gigabyte  Updated Stadium.glb";
import Lounge from "../../assets/Experience Lounge.glb";
import FanZone from "../../assets/meetngreet1.glb";

import BabylonScene from "./Scene";
import type { SceneEventArgs } from "./Scene";

import { store } from "../../redux/redux";

import { enableNavigation, pointerEvents } from "./Navigation";
import { addWaterShader } from "./MaterialCustomizer";
import {
  inputController,
  keyboardEvents,
  localPlayer,
  spawnLocalPlayer,
} from "./Player";
import {
  jerseyBTNs,
  setUpButtons,
  setupStadiumButton,
  setVideo,
  spawnJerseyButtons,
  viewerRef,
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
import { FanZoneName } from "../../constants/constants";
import {
  AllUsers,
  joinRoom,
  localUserLeave,
  onAnimPlayed,
  resetAllUsers,
  socket,
} from "./Network";

export let assetContainersHolder = [];
var localPlayerMaxHeight = 7.2;

export let temp;

type Props = {
  setisLoading: any,
  perspectiveChange: any,
  setPerspectiveChange: any,
  setisiframe: any,
  setmodalContent: any,
  setmodalWidth: any,
  setopenModal: any,
  setLoadingPercent: any,
  setFirstTime: any,
};

class Viewer extends Component<Props, {}> {
  constructor(props) {
    super(props);

    this.canvas = "";
    this.engine = "";
    this.scene = "";
    this.camera = "";
    this.freeCamera = "";
    this.light = "";
    this.music = "";
    this.zoneCallJoined = false;

    this.state = {};
  }

  onSceneMount = (e: SceneEventArgs) => {
    const { canvas, scene, engine } = e;
    this.canvas = canvas;
    this.engine = engine;
    this.scene = scene;

    temp = this.switchZone;

    this.setupCamera();
    this.setupLights();
    this.setupStudio();
    engine.hideLoadingUI();
    this.props.setisLoading(true);

    engine.runRenderLoop(() => {
      if (scene) {
        if (localPlayer) {
          if (localPlayer.parent.position.y != localPlayerMaxHeight) {
            localPlayer.parent.position.y = localPlayerMaxHeight;
          }
        }
        inputController(this.camera, scene);
        scene.render();
      }
    });
  };

  setupCamera = () => {
    this.camera = new BABYLON.ArcRotateCamera(
      "Camera",
      1.57,
      1.2,
      7.135,
      new BABYLON.Vector3(-5, 15, 250),
      this.scene
    );
    this.camera.attachControl(this.canvas, true);
    this.camera.checkCollisions = true;
    // this.camera.inputs.remove(this.camera.inputs.attached.keyboard);
    this.camera.fov = 1;
    this.camera.minZ = 0;
    this.camera.position = new BABYLON.Vector3(-5, 15, 250);

    this.camera.upperRadiusLimit = 8;
    this.camera.lowerRadiusLimit = 0;

    this.freeCamera = new BABYLON.FreeCamera(
      "FPPCam",
      BABYLON.Vector3.Zero(),
      this.scene
    );

    this.freeCamera.attachControl(this.canvas, true);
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
      (e) => {
        this.props.setLoadingPercent(Math.floor((e.loaded / 16916480) * 100));
      }
    ).then((assetContainer) => {
      assetContainer.meshes[0].position = new BABYLON.Vector3(0, 0, 0);
      assetContainersHolder.push({
        name: "Stadium",
        assetContainer: assetContainer,
        // cameraPosition: new BABYLON.Vector3(-5, 15, 250),
        cameraRotation: new BABYLON.Vector3(0, Math.PI, 0),
        cameraAlpha: 1.54,
        cameraBeta: 1.164,
        localPlayerPosition: new BABYLON.Vector3(-5, 7.2, 250),
        localPlayerRotation: new BABYLON.Vector3.Zero(),
        localPlayerMaxHeight: 7.2,
      });
      enableNavigation(assetContainer);
      spawnLocalPlayer(
        store.getState().UserReducer.userData.UUID,
        this.camera,
        this.scene
      ).then(() => {
        this.props.setisLoading(false);
        this.props.setFirstTime(false);
      });
      assetContainer.addAllToScene();
      pointerEvents(this.scene, this.camera);
      addWaterShader(this.scene);
      // joinRoom(this.camera, this.scene, {});
      const experienceZoneButtonMesh1 = assetContainer.meshes.find(
        (x) => x.name === "Portrait Button.001_primitive0"
      );

      const experienceZoneButtonMesh2 = assetContainer.meshes.find(
        (x) => x.name === "Portrait Button.002_primitive0"
      );

      setUpButtons(experienceZoneButtonMesh1, this.scene);
      setUpButtons(experienceZoneButtonMesh2, this.scene);

      keyboardEvents(this.scene);
      spawnJerseyButtons(this.scene).then((e) => {
        assetContainer.transformNodes.push(e);
      });
      this.setupLounge();
      this.setupFanZone();
      this.startBackgroundMusic();
    });
  };

  setupLounge = () => {
    BABYLON.SceneLoader.LoadAssetContainerAsync(
      Lounge,
      "",
      this.scene,
      () => {}
    ).then((loungeAssetContainer) => {
      loungeAssetContainer.meshes[0].position = new BABYLON.Vector3(
        200,
        0,
        200
      );

      const floorMesh = loungeAssetContainer.meshes.find(
        (mesh) => mesh.name === "Floor"
      );
      floorMesh.material.roughness = 0.21;
      enableNavigation(loungeAssetContainer);

      assetContainersHolder.push({
        name: "Experience Lounge",
        assetContainer: loungeAssetContainer,

        localPlayerPosition: new BABYLON.Vector3(200, 1.2, 220),
        localPlayerRotation: new BABYLON.Vector3(0, 0, 0),
        cameraAlpha: 1.571,
        cameraBeta: 1.281,
        localPlayerMaxHeight: 1.2,
      });
      const stadiumButtonMesh = loungeAssetContainer.meshes.find(
        (x) => x.name === "Portrait Button_primitive0"
      );
      setupStadiumButton(stadiumButtonMesh, this.scene);

      let productMeshes = [];

      const productMesh1 = loungeAssetContainer.meshes.find(
        (x) => x.name === "48 U Monitor"
      );

      const productMesh2 = loungeAssetContainer.meshes.find(
        (x) => x.name === "Aero 16"
      );

      const productMesh3 = loungeAssetContainer.meshes.find(
        (x) => x.name === "Aorus 15"
      );

      const productMesh4 = loungeAssetContainer.meshes.find(
        (x) => x.name === "FV43"
      );

      productMeshes.push(
        productMesh1,
        productMesh2,
        productMesh3,
        productMesh4
      );

      this.spawnInfoButton(
        productMesh1,
        { x: 1.5, y: 1.5, z: 1.5 },
        { x: 0.6, y: 0.4, z: 0.1 },
        "https://gigabyte-model-products.web.app/F048Monitor.html"
      );
      this.spawnInfoButton(
        productMesh2,
        { x: 0.8, y: 0.8, z: 0.8 },
        { x: 0.2, y: 0.2, z: 0 },
        "https://gigabyte-model-products.web.app/Aero16.html"
      );
      this.spawnInfoButton(
        productMesh3,
        { x: 0.8, y: 0.8, z: 0.8 },
        { x: 0.23, y: 0.3, z: 0 },
        "https://gigabyte-model-products.web.app/Aorus15.html"
      );
      this.spawnInfoButton(
        productMesh4,
        { x: 1.2, y: 1.2, z: 1.2 },
        { x: 0.5, y: 0.4, z: 0.1 },
        "https://gigabyte-model-products.web.app/FV43UMonitor.html"
      );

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
      // fanzoneAssetContainer.meshes[0].position = new BABYLON.Vector3(
      //   500,
      //   0,
      //   500
      // );
      enableNavigation(fanzoneAssetContainer);

      assetContainersHolder.push({
        name: FanZoneName,
        assetContainer: fanzoneAssetContainer,
        localPlayerPosition: new BABYLON.Vector3(0, 1.3, 3),
        localPlayerRotation: new BABYLON.Vector3.Zero(),
        cameraAlpha: 1.63,
        cameraBeta: 1.281,
        localPlayerMaxHeight: 1.3,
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
        onAnimPlayed(animName);
        localPlayer["currentAnim"] = index;
        element.onAnimationGroupEndObservable.add(() => {
          localPlayer.animations[0].play(true);
        });
      } else {
        element.stop();
      }
    }
  };

  switchZone = async (zoneName, setdisplayMessages) => {
    if (
      store.getState().UserReducer.userData.Role == "Visitor" &&
      zoneName == FanZoneName
    ) {
      window.enqueueSnackbar("Please participate in PC Build Game to enter", {
        variant: "info",
        autoHideDuration: 2000,
      });
      return;
    }
    store.dispatch(UPDATE_ZONE(zoneName));
    this.props.setisLoading(true);
    if (zoneName == FanZoneName) {
      LeaveChat();
      setdisplayMessages([]);
      await joinChat("FanZone");
      await joinCall("FanZone");
      await localUserLeave(
        store.getState().UserReducer.userData.UUID,
        store.getState().UserReducer.userData.Room_Id
      );
      if (AllUsers !== undefined) {
        AllUsers.forEach((user, i) => {
          if (user.userId != store.getState().UserReducer.userData.UUID) {
            this.scene.getMeshByName(user.userId)?.dispose();
          }
          AllUsers.splice(i, 1);
        });
      }

      resetAllUsers();

      joinRoom(this.scene, store.getState().AvatarReducer, "FanZone");

      this.zoneCallJoined = true;
    } else if (this.zoneCallJoined) {
      const roomid = store.getState().UserReducer.userData.Room_Id;
      await leaveCall();
      await LeaveChat();
      setdisplayMessages([]);
      await joinChat(roomid);
      await localUserLeave(
        store.getState().UserReducer.userData.UUID,
        store.getState().UserReducer.userData.Room_Id
      );
      if (AllUsers !== undefined) {
        AllUsers.forEach((user, i) => {
          if (user.userId != store.getState().UserReducer.userData.UUID) {
            this.scene.getMeshByName(user.userId)?.dispose();
          }
          AllUsers.splice(i, 1);
        });
      }

      resetAllUsers();
      joinRoom(this.scene, store.getState().AvatarReducer, roomid);
      this.zoneCallJoined = false;
    }

    if (zoneName === "Stadium") {
      this.startBackgroundMusic();
    }
    for (let index = 0; index < assetContainersHolder.length; index++) {
      const element = assetContainersHolder[index];
      if (element.name === zoneName) {
        this.music.stop();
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
        element.assetContainer.scene.cameras[0].alpha = element.cameraAlpha;
        element.assetContainer.scene.cameras[0].beta = element.cameraBeta;
        element.assetContainer.scene.getMeshByName(
          store.getState().UserReducer.userData.UUID
        ).position = element.localPlayerPosition;
        element.assetContainer.scene.getMeshByName(
          store.getState().UserReducer.userData.UUID
        ).rotation = element.localPlayerRotation;
        this.props.setisLoading(false);
        return;
      }
    }
  };

  takeSelfie = () => {
    BABYLON.ScreenshotTools.CreateScreenshot(
      this.engine,
      this.camera,
      {
        width: this.engine.getRenderWidth(),
        height: this.engine.getRenderHeight(),
      },
      (selfie) => {
        this.fade(document.getElementById("studio"), 1000);

        setTimeout(() => {
          this.download(selfie, "selfie.png");
        }, 1250);
      }
    );
  };

  fade = (element, duration) => {
    (function increment(value = 0) {
      element.style.opacity = String(value);
      if (element.style.opacity !== "1") {
        setTimeout(() => {
          increment(value + 0.1);
        }, duration / 10);
      }
    })();
  };

  download = (dataurl, filename) => {
    const link = document.createElement("a");
    link.href = dataurl;
    link.download = filename;
    link.click();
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

  startBackgroundMusic = () => {
    this.music = new BABYLON.Sound(
      "Music",
      "StadiumCrowd_cXy4P_01.wav",
      this.scene,
      null,
      {
        loop: true,
        autoplay: true,
      }
    );

    this.music.play();
  };

  openModal = (url) => {
    this.props.setmodalContent(url);
    this.props.setisiframe(true);
    this.props.setmodalWidth("md");
    this.props.setopenModal(true);
  };

  spawnInfoButton = (mesh, scale, offset, url) => {
    const infoBTN = BABYLON.MeshBuilder.CreateDisc(
      "info",
      { radius: 0.1, sideOrientation: BABYLON.Mesh.DOUBLESIDE },
      this.scene
    );

    const infoMat = new BABYLON.StandardMaterial("infoMat", this.scene);
    const tex = new BABYLON.Texture(
      "/Group 13007.png",
      this.scene,
      false,
      false
    );
    infoMat.diffuseTexture = tex;
    infoMat.opacityTexture = tex;
    infoMat.emissiveColor = BABYLON.Color3.White();

    infoBTN.material = infoMat;
    infoBTN.actionManager = new BABYLON.ActionManager(this.scene);
    infoBTN.actionManager.registerAction(
      new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, () => {
        this.openModal(url);
      })
    );

    infoBTN.parent = mesh;
    infoBTN.scaling = new BABYLON.Vector3(scale.x, scale.y, scale.z);
    infoBTN.position = new BABYLON.Vector3(offset.x, offset.y, offset.z);

    let initialScale = 1;
    let finalScale = 1.25;

    const anim = BABYLON.Animation.CreateAndStartAnimation(
      "infoAnim",
      infoBTN,
      "scalingDeterminant",
      30,
      30,
      initialScale,
      finalScale,
      BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE,
      null
    );

    anim.onAnimationEndObservable.add(() => {
      if (anim.speedRatio === 1) {
        anim.speedRatio = -1;
      } else {
        anim.speedRatio = 1;
      }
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
