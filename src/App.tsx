import { Routes, Route } from "react-router-dom";
import "./App.css";
import LoginPage from "./views/Auth/login";
import ResetPasswordPage from "./views/Auth/reset.password";
import DashboardPage from "./views/Dashboard/dashboard";
import ListUserPage from "./views/User/listUser";
import RolesPage from "./views/Users/Role";
import AddRolePage from "./views/Users/Role/create";
import StoreAccessPage from "./views/Users/StoreAccess";
import UserListPage from "./views/Users/User";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/user/list-user" element={<ListUserPage />} />
      <Route path="/users/list" element={<UserListPage />} />
      <Route path="/users/roles" element={<RolesPage />} />
      <Route path="/users/roles/add-role" element={<AddRolePage />} />
      <Route path="/users/store-access" element={<StoreAccessPage />} />
    </Routes>
  );
};

export default App;
