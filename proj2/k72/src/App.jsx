import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import Home from "../../../proj2/k72/src/assets/pages/Home";
import Agence from "../../../proj2/k72/src/assets/pages/Agence";
import Projects from "../../../proj2/k72/src/assets/pages/Projects";

const App = () => {
  return (
    <div className="text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agence" element={<Agence />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </div>
  );
};

export default App;
