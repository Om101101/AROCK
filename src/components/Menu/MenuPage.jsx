import React from "react";
import MenuLeft from "./MenuLeft";
import MenuRight from "./MenuRight";

function MenuPage() {
  return (
    <div className="fixed h-screen w-full top-0 z-50">
      <MenuLeft />
      <MenuRight />
    </div>
  );
}

export default MenuPage;
