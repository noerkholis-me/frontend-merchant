import React, { ReactNode } from "react";
import Helmet from "react-helmet";
import Header from "./Templates/Header";
import Sidebar from "./Templates/Sidebar";
import { Container } from "./merchant.styles";
import useWindowDimensions from "../../hooks/useWIndowDimensions";

interface Props {
  title?: String;
  children?: ReactNode;
}

const MerchantLayout = ({ children, title }: Props) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const { width } = useWindowDimensions();

  return (
    <>
      <Helmet>
        <title>{title ?? "Sandbox Merchant"}</title>
      </Helmet>
      <Header onHamburgerClick={() => setSidebarOpen(!sidebarOpen)} open={sidebarOpen}/>
      <Sidebar sidebar={sidebarOpen} />
      <Container
        open={sidebarOpen}
        className="content-wrapper"
        onClick={() => {
          if (!sidebarOpen && width && width <= 991) setSidebarOpen(!sidebarOpen);
        }}
      >
        {children}
      </Container>
    </>
  );
};

export default MerchantLayout;
