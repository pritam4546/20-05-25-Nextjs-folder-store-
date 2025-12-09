import React from "react";
import Video from "./Video";
import TestComponent from "./TestComponent";


const HomeHeroText = () => {
  return (
    <div className="font-[font1] pt-5 text-center">
      <div className="text-[9.5vw] flex items-center justify-center uppercase leading-[8vw]">L'étincelle</div>
      <div className="text-[9.5vw] flex items-center justify-center uppercase leading-[8vw]">
        qui
        <div className="h-[7vw] w-[16vw] -mt-3 rounded-full overflow-hidden ">
          <TestComponent/>
        </div>
        génère
      </div>
      <div className="text-[9.5vw] flex items-center justify-center uppercase leading-[8vw]">la créativité</div>
    </div>
  );
};

export default HomeHeroText;
