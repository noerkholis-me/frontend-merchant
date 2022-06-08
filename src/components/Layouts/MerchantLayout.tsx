import React, { ReactNode } from "react";
import Helmet from "react-helmet";
import Header from "./Templates/Header";
import Sidebar from "./Templates/Sidebar";
import NewSideBar from "./Templates/Sidebar/newSidebar";
import { Container } from "./merchant.styles";
import useWindowDimensions from "../../hooks/useWIndowDimensions";
import useRedux from "src/redux/useRedux";
import { useNavigate } from "react-router-dom";
import { openSidebar } from "src/redux/customize/customize.reducer";
import AuthService from "src/services/AuthService";

interface Props {
  title?: String;
  children?: ReactNode;
}

const MerchantLayout = ({ children, title }: Props) => {
  const navigate = useNavigate();
  const auth = new AuthService();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const { width } = useWindowDimensions();
  const { thunkDispatch, storeState } = useRedux();

  const handleClick = () => {
    thunkDispatch(
      openSidebar({ SIDEBAR_OPEN: !storeState.Customize.SIDEBAR_OPEN })
    )
      .unwrap()
      .then((res) => {
        setSidebarOpen(res.SIDEBAR_OPEN);
      });
  };

  React.useEffect(() => {
    if (!auth.isAuthenticated()) {
      navigate("/login");
    }
  }, []);

  return (
    <>
      <Helmet>
        <title>{title ?? "Sandbox Merchant"}</title>
      </Helmet>
      <Header
        onHamburgerClick={() => handleClick()}
        open={storeState.Customize.SIDEBAR_OPEN}
      />
      {/* <Sidebar sidebar={storeState.Customize.SIDEBAR_OPEN} /> */}
      <NewSideBar
        sidebar={storeState.Customize.SIDEBAR_OPEN}
        handleClickSideBar={() => handleClick()}
      />
      <Container
        open={storeState.Customize.SIDEBAR_OPEN}
        className="content-wrapper"
        onClick={() => {
          if (!storeState.Customize.SIDEBAR_OPEN && width && width <= 991)
            handleClick();
        }}
      >
        {children}
      </Container>
    </>
  );
};

export default MerchantLayout;
