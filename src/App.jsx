import React from "react";
import Home from "./pages/Home.jsx";
import "./App.css";

const App = () => {
  return (
    <div className="min-h-screen w-full bg-[var(--dark-cocoa)] text-[var(--cream-white)] font-sans overflow-hidden">
      <Home />
    </div>
  );
};

export default App;
