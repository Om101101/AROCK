import React from "react";
import { RiPlayMiniFill } from "react-icons/ri";

function SubHeading() {
  return (
    <div className="absolute bottom-8 left-6 right-6 flex justify-between items-end text-white">
      {/* Play Button — rectangular like AROCK */}
      <div className="flex items-center gap-3 cursor-pointer group">
        <div className="border border-white px-2 py-1.5 group-hover:bg-white transition-colors duration-200 flex items-center justify-center">
          <RiPlayMiniFill className="text-white group-hover:text-black text-base" />
        </div>
        <span className="uppercase text-[9px] tracking-[0.2em] leading-snug font-normal">
          Play <br /> The Film
        </span>
      </div>

      {/* Right Tags */}
      <div className="flex gap-10 text-[9px] uppercase tracking-[0.18em] font-normal">
        <span className="leading-snug text-right">
          Frontend <br /> Devloper
        </span>
        <span className="leading-snug text-right">
          Indian <br /> Lucknow | Unnao
        </span>
      </div>
    </div>
  );
}

export default SubHeading;
