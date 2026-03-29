import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Black() {
  const blackRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(blackRef.current, {
      y: "-100%",
      delay: 1.5,
      duration: 0.8,
      ease: "power3.inOut",
    });
  });

  return (
    <div
      ref={blackRef}
      className="h-screen bg-[#111] w-full z-10 fixed top-0 left-0"
    ></div>
  );
}

export default Black;
