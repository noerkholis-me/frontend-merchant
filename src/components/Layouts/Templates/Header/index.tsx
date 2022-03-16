import { NormalText } from "src/components/styled/text.styled";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { HeaderContainer } from "./header.styles";
import NotificationSection from "./Notification";
import { Box } from "@mui/material";
import styled from "styled-components";
import "src/assets/css/adminlte.css";

export interface HeaderProps {
  open?: Boolean;
  onHamburgerClick?: any;
}

const Header = ({ open, onHamburgerClick }: HeaderProps) => {
  return (
    <HeaderContainer
      open={open}
      className={`main-header navbar navbar-expand navbar-white navbar-light`}
    >
      <ul className="navbar-nav">
        <li className="nav-item" onClick={onHamburgerClick}>
          <a className="nav-link" role="button">
            <FontAwesomeIcon icon={faBars}></FontAwesomeIcon>
          </a>
        </li>
      </ul>

      <ul className="navbar-nav ml-auto">
        <li className="nav-item">
          <a className="nav-link" href="#" role="button">
            <i className="fas fa-search"></i>
          </a>
          <div className="navbar-search-block">
            <form className="form-inline">
              <div className="input-group input-group-sm">
                <input
                  className="form-control form-control-navbar"
                  type="search"
                  placeholder="Search"
                />
                <div className="input-group-append">
                  <button className="btn btn-navbar" type="submit">
                    <i className="fas fa-search"></i>
                  </button>
                  <button className="btn btn-navbar" type="button">
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </li>
        <List className="nav-item">
          <a className="nav-link">
            <NormalText color={"rgba(0, 0, 0, 0.5)"} isPressable>
              Merchant Guide
            </NormalText>
          </a>
        </List>
        <List className="nav-item">
          <a className="nav-link">
            <NormalText color={"rgba(0, 0, 0, 0.5)"} isPressable>
              Contact CS
            </NormalText>
          </a>
        </List>
        <List className="nav-item">
          <a className="nav-link">
            <NormalText color={"rgba(0, 0, 0, 0.5)"} isPressable>
              Seller Help
            </NormalText>
          </a>
        </List>
        <li className="nav-item">
          <NotificationSection />
        </li>
      </ul>
    </HeaderContainer>
  );
};

const List = styled.li`
  transition: ease-in-out 0.3s;
  @media only screen and (max-width: 768px) {
    display: none;
  }
`;

export default Header;
