
import React from "react";
import { Routes, Route } from "react-router-dom";
import Gallery from "./components/Gallery";
import ImageDetail from "./components/ImageDetail";

export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/image/:nasaId" element={<ImageDetail />} />
      </Routes>
    </div>
  );
}
