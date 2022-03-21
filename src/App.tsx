import { Routes, Route } from "react-router-dom";
import "./App.css";
import LoginPage from "./views/Auth/login";
import ResetPasswordPage from "./views/Auth/reset.password";
import DashboardPage from "./views/Dashboard/dashboard";
import RolesPage from "./views/Users/Role";
import AddRolePage from "./views/Users/Role/create";
import UpdateRolePage from "./views/Users/Role/update";
import StoreAccessPage from "./views/Users/StoreAccess";
import UserListPage from "./views/Users/User";
import AddUserPage from "./views/Users/User/create";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/users/list" element={<UserListPage />} />
      <Route path="/users/list/add-user" element={<AddUserPage />} />
      <Route path="/users/roles" element={<RolesPage />} />
      <Route path="/users/roles/add-role" element={<AddRolePage />} />
      <Route path="/users/roles/:id/update" element={<UpdateRolePage />} />
      <Route path="/users/store-access" element={<StoreAccessPage />} />
    </Routes>
  );
};

export default App;
