import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";

function LodeChild() {
  const lineRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(lineRef.current, {
      width: "100%",
      duration: 1.3,
      delay: 0.7,
      ease: "expo.out",
    }).to(lineRef.current, {
      opacity: 0,
      duration: 0.3,
    });
  });

  return <div ref={lineRef} className="w-0 h-full bg-white rounded"></div>;
}

export default LodeChild;
