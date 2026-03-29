import React from "react";

function Logo() {
  return (
    <div className="w-12 h-12">
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
        <path
          d="M10 50 Q50 10 90 50 Q50 90 10 50 Z"
          stroke="white"
          strokeWidth="4"
          fill="transparent"
        />
      </svg>
    </div>
  );
}

export default Logo;
