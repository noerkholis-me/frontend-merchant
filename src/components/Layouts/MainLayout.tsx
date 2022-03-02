import React, { ReactNode } from "react";
import { Helmet } from "react-helmet";

interface Props {
  title?: string;
  meta?: string;
  description?: string;
  children: ReactNode;
}

const MainLayout = ({ title, children }: Props) => {
  return (
    <>
      <Helmet>
        <meta charSet="UTF-8" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title ?? "Sandbox"}</title>
      </Helmet>
      {children}
    </>
  );
};

export default MainLayout;
