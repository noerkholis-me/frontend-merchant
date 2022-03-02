import * as React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./views/Home/home";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
};

export default App;
