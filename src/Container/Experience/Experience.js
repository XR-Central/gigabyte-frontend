import React, { useState } from "react";
import LoadingScreen from "../LoadingScreen/LoadingScreen";
import ExperienceUI from "./ExperienceUI/ExperienceUI";
import Viewer from "./Viewer";

function Experience() {
  const [isLoading, setisLoading] = useState(false);
  return (
    <div>
      <Viewer setisLoading={setisLoading} />
      {isLoading && <LoadingScreen />}
      {!isLoading && <ExperienceUI />}
    </div>
  );
}

export default Experience;
