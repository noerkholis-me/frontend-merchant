import React from "react";
import styled from "styled-components";
import { Stack, Box } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { Link } from "react-router-dom";

interface Props {
  item?: MenuTypes;
}

export interface MenuTypes {
  id: string;
  type: string;
  path: string;
  permission: string[];
  text: string;
  children?: Children[];
}

interface Children {
  id: string;
  type: string;
  path: string;
  permission: string[];
  text: string;
  children?: any;
}

const NavItem = ({ item }: Props) => {
  return (
    <BoxStyled
      component={"li"}
      className={"nav-link"}
      sx={{ cursor: "pointer" }}
    >
      <Link to={item?.path ?? ""}>
        <Stack direction={"row"} justifyContent={"space-between"}>
          <NormalText color={"#343a40"} fontSize="14px">
            {item?.text}
          </NormalText>
        </Stack>
      </Link>
    </BoxStyled>
  );
};

const BoxStyled = styled(Box)`
  margin: 1px 0;
  &:hover {
    background: #f1f1f1;
  }
  &:focus {
    background: #ffc535;
  }
  &:active {
    background: #ffc535;
    color: white !important;
  }
`;

export default NavItem;
