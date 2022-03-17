import React, { useState } from "react";
import { Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { NormalText } from "src/components/styled/text.styled";
import UserGroups from "../layout";

const StoreAccessPage = () => {

  return (
    <MerchantLayout>
      <UserGroups tabActive={2}>
        <NormalText>Store Access Page</NormalText>
      </UserGroups>
    </MerchantLayout>
  );
};

export default StoreAccessPage;
