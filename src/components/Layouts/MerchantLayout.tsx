import React, { ReactNode } from "react";
import Helmet from "react-helmet";
import Header from "./Templates/Header";
import Sidebar from "./Templates/Sidebar";
import { Container } from "./merchant.styles";

interface Props {
  title?: String;
  children?: ReactNode;
}

const MerchantLayout = ({ children, title }: Props) => {
  return (
    <>
      <Helmet>
        <title>{title ?? "Sandbox Merchant"}</title>
      </Helmet>
      <Header />
      <Sidebar />
      <Container>{children}</Container>
    </>
  );
};

export default MerchantLayout;
