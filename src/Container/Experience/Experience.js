import React, { useEffect, useState } from "react";
import { joinChat } from "../../Agora/AgoraChatService/agoraChat";
import { joinCall } from "../../Agora/AgoraVideoService/agoraVideoService";
import { store } from "../../redux/redux";
import LoadingScreen from "../LoadingScreen/LoadingScreen";
import ExperienceUI from "./ExperienceUI/ExperienceUI";
import Viewer from "./Viewer";

function Experience() {
  const [isLoading, setisLoading] = useState(false);
  useEffect(() => {
    // joinCall(store.getState().UserReducer.userData.Room_Id);
    joinChat(store.getState().UserReducer.userData.Room_Id);
  }, []);
  return (
    <div>
      <Viewer setisLoading={setisLoading} />
      {isLoading && <LoadingScreen />}
      {!isLoading && <ExperienceUI />}
    </div>
  );
}

export default Experience;
