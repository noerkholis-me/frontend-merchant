import * as React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import LoginPage from "./views/Auth/login";
import ResetPasswordPage from "./views/Auth/reset.password";
import DashboardPage from "./views/Dashboard/dashboard";
import ListUserPage from "./views/User/listUser";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/user/list-user" element={<ListUserPage />} />
    </Routes>
  );
};

export default App;
