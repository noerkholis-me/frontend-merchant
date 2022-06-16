import React from "react";
import styled, { css, CSSProperties } from "styled-components";
import { Stack, Box } from "@mui/material";
import { IconChevronDown, IconChevronLeft } from "@tabler/icons";
import { NormalText } from "src/components/styled/text.styled";
import NavItem from "./NavItem";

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

const NavCollapse = ({ item }: Props) => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <BoxStyled
        className="nav-link"
        open={open}
        style={{
          cursor: "pointer",
          background: open ? "rgb(0 0 0 / 10%)" : "",
          borderRadius: open ? "0.25rem" : "",
        }}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          onClick={() => setOpen(!open)}
        >
          <NormalText color={'#343a40'} fontSize="14px">{item?.text}</NormalText>
          {open ? <IconChevronDown /> : <IconChevronLeft />}
        </Stack>
      </BoxStyled>
      {open && (
        <MenuItemContainer>
          {item &&
            item.children &&
            item.children.map((menu) => <NavItem item={menu}></NavItem>)}
        </MenuItemContainer>
      )}
    </>
  );
};
interface BoxProps {
  open: Boolean;
  style?: CSSProperties;
}

const MenuItemContainer = styled(Box)`
  margin: "0 0 0 10px";
  transition: cubic-bezier(0.55, 0.055, 0.675, 0.19) 0.5s;
`;

const BoxStyled = styled.div<BoxProps>`
  margin: 1px 0;
  padding: 0.5rem 1rem;
  ${(p) =>
    p.open === true &&
    css`
      user-select: none;
      -ms-user-select: none;
      -moz-user-select: none;
      -ms-touch-select: none;
      -webkit-user-select: none;
      color: black !important;
    `}
  &:hover {
    background: #f1f1f1;
    color: black !important;
  }
`;

export default NavCollapse;
