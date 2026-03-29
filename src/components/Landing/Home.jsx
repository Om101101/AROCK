import React, { useRef } from "react";
import NavBar from "./../navbar/NavBar";
import CenterText from "./../Center/CenterText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Black from "./Black";
function Home() {
  const pageRef = useRef(null);

  useGSAP(() => {
    gsap.to(pageRef.current, {
      opacity: 1,
      delay: 2.1,
      duration: 1,
    });
  });

  return (
    <div>
      <Black />

      <div
        ref={pageRef}
        className="opacity:0 text-white h-screen w-full bg-cover bg-center  bg-[url(https://images.prismic.io/arock-website-2023/d4147892-cb03-4582-af32-326bb109803f_AROCK-_1502.jpg?fm=webp&q=100&fit=crop)]"
      >
        <NavBar />
        <CenterText />
      </div>
    </div>
  );
}

export default Home;
