import React, { ReactNode } from 'react';
import { Helmet } from 'react-helmet';

interface Props {
  title?: string;
  children: ReactNode;
}

const LoginLayout = ({ title, children }: Props) => {
  return (
    <>
      <Helmet>
        <title>{title ?? 'Pagii Ordering Merchant'}</title>
        <meta name="sandbox" content="Pagii Ordering Merchant App" />
        <link
          href="https://fonts.googleapis.com/css?family=Titillium+Web:200,200i,300,300i,400,400i,600,600i,700,700i,900"
          rel="stylesheet"
        ></link>
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat"
          rel="stylesheet"
        ></link>
      </Helmet>
      {children}
    </>
  );
};

export default LoginLayout;
