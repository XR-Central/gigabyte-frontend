import React, { useEffect, useRef, useState } from "react";
import { joinChat } from "../../Agora/AgoraChatService/agoraChat";
import { joinCall } from "../../Agora/AgoraVideoService/agoraVideoService";
import { store } from "../../redux/redux";
import LoadingScreen from "../LoadingScreen/LoadingScreen";
import ExperienceUI from "./ExperienceUI/ExperienceUI";
import Viewer from "./Viewer";

function Experience() {
  const [isLoading, setisLoading] = useState(false);
  const [perspectiveChange, setPerspectiveChange] = useState(true);
  const [openModal, setopenModal] = useState(true);

  const ref = useRef();

  const startAnim = (name) => {
    ref.current.startAnimation(name);
  };

  const switchZone = (name, setdisplayMessages) => {
    ref.current.switchZone(name, setdisplayMessages);
  };

  const takeSelfie = () => {
    ref.current.takeSelfie();
  };

  const switchCam = () => {
    ref.current.switchCam();
  };

  useEffect(() => {
    // joinCall(store.getState().UserReducer.userData.Room_Id);
    joinChat(store.getState().UserReducer.userData.Room_Id);
  }, []);
  return (
    <div>
      <Viewer
        setisLoading={setisLoading}
        ref={ref}
        setPerspectiveChange={setPerspectiveChange}
        perspectiveChange={perspectiveChange}
        takeSelfie={takeSelfie}
      />
      {isLoading && <LoadingScreen />}
      {!isLoading && (
        <ExperienceUI
          startAnim={startAnim}
          switchZone={switchZone}
          setPerspectiveChange={setPerspectiveChange}
          perspectiveChange={perspectiveChange}
          switchCam={switchCam}
          setopenModal={setopenModal}
          openModal={openModal}
          takeSelfie={takeSelfie}
        />
      )}
    </div>
  );
}

export default Experience;
