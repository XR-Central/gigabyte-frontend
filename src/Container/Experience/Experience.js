import React, { useRef, useState } from "react";
import LoadingScreen from "../LoadingScreen/LoadingScreen";
import ExperienceUI from "./ExperienceUI/ExperienceUI";
import Viewer from "./Viewer";

function Experience() {
  const [isLoading, setisLoading] = useState(false);
  const ref = useRef();

  const startAnim = (name) => {
    ref.current.startAnimation(name);
  };

  const switchZone = (name) => {
    ref.current.switchZone(name);
  };

  return (
    <div>
      <Viewer setisLoading={setisLoading} ref={ref} />
      {isLoading && <LoadingScreen />}
      {!isLoading && (
        <ExperienceUI startAnim={startAnim} switchZone={switchZone} />
      )}
    </div>
  );
}

export default Experience;
