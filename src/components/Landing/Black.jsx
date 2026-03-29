import React, { useRef } from "react";
import { useGSAP } from '@gsap/react';
import gsap from "gsap";

function Black() {
  const blackRef = useRef(null);

  useGSAP(() => {
    gsap.to(blackRef.current, {
      y: "-100%",
      delay: 1,
      duration: 0.5,
    });
   
  });


  return (
    <div ref={blackRef} className="h-screen bg-[#111] w-full z-10 fixed "></div>
  );
}

export default Black;
