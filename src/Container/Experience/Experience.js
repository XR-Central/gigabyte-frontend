import React, { useState } from "react";
import LoadingScreen from "../LoadingScreen/LoadingScreen";
import ExperienceUI from "./ExperienceUI/ExperienceUI";
import Viewer from "./Viewer";

function Experience() {
  const [loadingPercent, setLoadingPercent] = useState(100);
  return (
    <div>
      {loadingPercent == 100 ? (
        <>
          <Viewer setLoadingPercent={setLoadingPercent} />
          <ExperienceUI />
        </>
      ) : (
        <LoadingScreen />
      )}
    </div>
  );
}

export default Experience;
