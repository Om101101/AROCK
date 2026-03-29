import React from "react";
import LodeParent from "./components/Loading/LodeParent";
import Home from "./components/Landing/Home";
import MenuPage from "./components/Menu/MenuPage";
function App() {
  return (
    <div className="h-screen bg-[#111] overflow-hidden">
      <MenuPage />
      <LodeParent />
      <Home />
    </div>
  );
}

export default App;
