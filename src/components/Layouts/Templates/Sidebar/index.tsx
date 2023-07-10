import React from "react";
import IconSandboxSmall from "src/assets/media/icons/ic-sandbox-small.svg";
//import SandboxLogo from "src/assets/media/images/sandbox.svg";
import NewSandboxLogo from "src/assets/media/icons/Logo-Pagii-Sandbox.svg";
import features from "src/constants/MenuItem/features";
import NavCollapse from "./NavCollapse";
import NavItem from "./NavItem";
import { Stack } from "@mui/material";
import { SidebarContainer } from "./sidebar.styles";
import useRedux from "src/redux/useRedux";
import "../../../../assets/css/adminlte.css";

export interface SidebarProps {
  sidebar: Boolean;
}

const Sidebar = ({ sidebar }: SidebarProps) => {
  const {
    storeState: { Auth, User },
  } = useRedux();

  React.useEffect(() => {
    console.log("USERRRR", User);
  }, []);
  return (
    <SidebarContainer
      sidebar={sidebar}
      className="main-sidebar sidebar-light-primary elevation-4"
    >
      <a href="/" className="brand-link">
        <img src={IconSandboxSmall} className="brand-image" />
        <span className="brand-text font-weight-light">Sandbox</span>
      </a>

      <div className="sidebar">
        <Stack
          direction={"column"}
          className="user-panel mt-3 pb-3 mb-3 d-grid"
        >
          <div className="image text-center">
            <img
              style={{ height: "5rem", width: "5rem" }}
              src={NewSandboxLogo}
              className="img-circle elevation-2"
              alt="User Image"
            />
          </div>
          <div className="info text-center mt-2">
            <a href="#" className="d-block">
              {Auth &&
              Auth.data &&
              Auth.data.profile_data &&
              Auth.data.profile_data.full_name
                ? Auth.data.profile_data.full_name
                : ""}
            </a>
          </div>
        </Stack>

        <nav className="mt-2">
          <ul className="nav nav-pills nav-sidebar flex-column" role="menu">
            {features &&
              features.map((item, index) =>
                item.type === "collapse" ? (
                  <NavCollapse key={"collapse-" + index} item={item} />
                ) : (
                  <NavItem key={"nav-" + index} item={item} />
                )
              )}
          </ul>
        </nav>
      </div>
    </SidebarContainer>
  );
};

export default Sidebar;
