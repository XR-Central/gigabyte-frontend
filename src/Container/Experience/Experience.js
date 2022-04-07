import React, { useState } from "react";
import LoadingScreen from "../LoadingScreen/LoadingScreen";
import ExperienceUI from "./ExperienceUI/ExperienceUI";
import Viewer from "./Viewer";

function Experience() {
<<<<<<< HEAD
  const [loadingPercent, setLoadingPercent] = useState(false);
  return (
    <div>
      {!loadingPercent ? (
        <>
          <Viewer setLoadingPercent={setLoadingPercent} />
          <ExperienceUI />
        </>
      ) : (
        <LoadingScreen />
      )}
=======
  const [isLoading, setisLoading] = useState(false);
  return (
    <div>
      <Viewer setisLoading={setisLoading} />
      {isLoading && <LoadingScreen />}
      {!isLoading && <ExperienceUI />}
>>>>>>> 7d66da9fd5a131c6163c6fd1dadc1d258f98dbf2
    </div>
  );
}

export default Experience;
