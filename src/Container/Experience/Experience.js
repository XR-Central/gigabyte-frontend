import React, { useEffect, useRef, useState } from "react";
import { joinChat } from "../../Agora/AgoraChatService/agoraChat";
import { store } from "../../redux/redux";
import LoadingScreen from "../LoadingScreen/LoadingScreen";
import ExperienceUI from "./ExperienceUI/ExperienceUI";
import Tutorial from "./ExperienceUI/UI_Components/Tutorial/Tutorial";
import Viewer from "./Viewer";

function Experience() {
  const [isLoading, setisLoading] = useState(false);
  const [perspectiveChange, setPerspectiveChange] = useState(true);
  const [openModal, setopenModal] = useState(true);
  const [width, setwidth] = useState(null);
  const [modalWidth, setmodalWidth] = useState("md");
  const [isiframe, setisiframe] = useState(false);

  const onClose = () => {
    setopenModal(false);
  };
  const [modalContent, setmodalContent] = useState(
    <Tutorial onClose={onClose} />
  );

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
        setopenModal={setopenModal}
        setisiframe={setisiframe}
        setmodalWidth={setmodalWidth}
        setmodalContent={setmodalContent}
      />
      {isLoading && <LoadingScreen />}
      {!isLoading && (
        <ExperienceUI
          width={width}
          modalContent={modalContent}
          setmodalContent={setmodalContent}
          setwidth={setwidth}
          startAnim={startAnim}
          switchZone={switchZone}
          modalWidth={modalWidth}
          setmodalWidth={setmodalWidth}
          setPerspectiveChange={setPerspectiveChange}
          perspectiveChange={perspectiveChange}
          switchCam={switchCam}
          setopenModal={setopenModal}
          openModal={openModal}
          takeSelfie={takeSelfie}
          isiframe={isiframe}
          setisiframe={setisiframe}
        />
      )}
    </div>
  );
}

export default Experience;
