import React, { useState } from "react";

import {
  ProSidebar,
  Menu,
  MenuItem,
  SidebarHeader,
  SidebarContent,
  SubMenu,
} from "react-pro-sidebar";
import { Link } from "react-router-dom";
import { FiArrowLeftCircle, FiArrowRightCircle } from "react-icons/fi";

import "react-pro-sidebar/dist/css/styles.css";
import "./Header.css";
import useRedux from "src/redux/useRedux";
import SandboxLogo from "src/assets/media/images/sandbox.svg";
import features from "src/constants/MenuItem/features";
import IconSandboxSmall from "src/assets/media/icons/ic-sandbox-small.svg";

export interface SidebarProps {
  sidebar: boolean;
  handleClickSideBar: () => void;
}

const Header = ({ sidebar, handleClickSideBar }: SidebarProps) => {
  const [menuCollapse, setMenuCollapse] = useState(false);

  const {
    storeState: { Auth },
  } = useRedux();

  const menuIconClick = () => {
    menuCollapse ? setMenuCollapse(false) : setMenuCollapse(true);
  };

  const checkFeatures = (permission: string[]) => {
    let result = false;
    if (Auth && Auth.data && Auth.data.features_and_permissions) {
      Auth.data.features_and_permissions.some((r) =>
        permission.includes(`${r.feature_name}@is_view`)
      );
      result = true;
    }

    return result;
  };

  console.log("AUTHHHHHHH", Auth);

  return (
    <>
      <div id="header">
        <ProSidebar collapsed={sidebar}>
          <SidebarHeader>
            {sidebar ? (
              <div className="logotext">
                <div
                  className="image text-center"
                  style={{ marginTop: 50, marginBottom: 10 }}
                >
                  <img
                    src={IconSandboxSmall}
                    className="brand-image"
                    style={{ width: 50, height: 100 }}
                  />
                </div>
              </div>
            ) : (
              <div className="logotext">
                <div className="image text-left">
                  <img
                    style={{
                      height: "4rem",
                      width: "4rem",
                      marginTop: 30,
                      borderRadius: 10,
                      marginLeft: 20,
                    }}
                    src={SandboxLogo}
                    className="elevation-2"
                    alt="User Image"
                  />
                </div>
                <div
                  className="info text-left mt-2"
                  style={{ marginBottom: 10, marginLeft: 20 }}
                >
                  <span className="d-block">
                    {Auth &&
                    Auth.data &&
                    Auth.data.profile_data &&
                    Auth.data.profile_data.full_name
                      ? Auth.data.profile_data.full_name
                      : ""}
                  </span>
                </div>
              </div>
            )}
            <div className="closemenu" onClick={handleClickSideBar}>
              {sidebar ? <FiArrowRightCircle /> : <FiArrowLeftCircle />}
            </div>
          </SidebarHeader>
          <SidebarContent>
            <Menu iconShape="square">
              {features &&
                features.map((item, index) => (
                  <div key={"menu-" + index}>
                    {checkFeatures(item.permission) &&
                      (item.type === "collapse" ? (
                        <SubMenu
                          title={item.text}
                          icon={
                            <img
                              src={item.icon}
                              alt="icon"
                              style={{ width: "20px", height: "20px" }}
                            />
                          }
                        >
                          {item.children &&
                            item.children.length !== 0 &&
                            item.children.map(
                              (x, y) =>
                                checkFeatures(x.permission) && (
                                  <MenuItem
                                    active={
                                      window.location.pathname === x.path
                                        ? true
                                        : false
                                    }
                                  >
                                    {x.text}
                                    <Link to={x.path} />
                                  </MenuItem>
                                )
                            )}
                        </SubMenu>
                      ) : (
                        <MenuItem
                          active={
                            window.location.pathname === item.path
                              ? true
                              : false
                          }
                          icon={
                            <img
                              src={item.icon}
                              alt="icon"
                              style={{ width: "20px", height: "20px" }}
                            />
                          }
                        >
                          {item.text}
                          <Link to={item.path} />
                        </MenuItem>
                      ))}
                  </div>
                ))}
            </Menu>
          </SidebarContent>
        </ProSidebar>
      </div>
    </>
  );
};

export default Header;
