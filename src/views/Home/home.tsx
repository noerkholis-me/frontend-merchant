import React from "react";
import { AppContainer } from "../../components/styled/layout.styled";
import { NormalText } from "../../components/styled/text.styled";
import { Stack } from "../../components/styled/layout.styled";
import MainLayout from "components/Layouts/MainLayout";

const HomePage = () => {
  return (
    <MainLayout>
      <AppContainer position="fixed">
        <Stack direction="row" align="center">
          <NormalText>This is an home page</NormalText>
        </Stack>
      </AppContainer>
    </MainLayout>
  );
};

export default HomePage;
