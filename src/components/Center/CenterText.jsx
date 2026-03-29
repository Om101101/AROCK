import React from "react";
import HeroText from "./HeroText";
import SubHeading from "./SubHeading";

function CenterText() {
  return (
    <>
      {/* True vertical center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-6">
        <HeroText />
      </div>

      <SubHeading />
    </>
  );
}

export default CenterText;
