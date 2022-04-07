import React, { useState } from "react";
import LoadingScreen from "../LoadingScreen/LoadingScreen";
import ExperienceUI from "./ExperienceUI/ExperienceUI";
import Viewer from "./Viewer";

function Experience() {
  const [loadingPercent, setLoadingPercent] = useState(false);
  return (
    <div>
      <Viewer setLoadingPercent={setLoadingPercent} />
      {loadingPercent && <LoadingScreen />}
      {!loadingPercent && <ExperienceUI />}
    </div>
  );
}

export default Experience;
