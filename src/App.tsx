import * as React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./views/Home/home";
import LoginPage from "./views/Auth/login";
import ResetPasswordPage from "./views/Auth/reset.password";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
    </Routes>
  );
};

export default App;
