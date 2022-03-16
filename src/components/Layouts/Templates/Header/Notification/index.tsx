import React from "react";
import BasicPopover from "src/components/Popover/basic";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/free-regular-svg-icons";
import { Box } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";

const NotificationSection = () => {
  const [open, setOpen] = React.useState(false);
  const [anchor, setAnchor] = React.useState<HTMLButtonElement | null>(null);

  return (
    <>
      <a className="nav-link" data-toggle="dropdown">
        <StyledButton
          onClick={(e) => {
            setOpen(!open);
            setAnchor(e.currentTarget);
          }}
        >
          <FontAwesomeIcon
            color={"rgba(0, 0, 0, 0.5)"}
            icon={faBell}
          ></FontAwesomeIcon>
          {/* <span className="badge badge-warning navbar-badge">15</span> */}
        </StyledButton>
      </a>
      <BasicPopover
        id="notification popover"
        anchorEl={anchor}
        open={open}
        handleClose={() => {
          setOpen(!open);
          setAnchor(null);
        }}
      >
        <Box width={"250px"} textAlign={'center'} padding={'20px 5px'}>
          <NormalText fontSize="12px" color={"rgba(0, 0, 0, 0.5)"}>
            Notification Empty.
          </NormalText>
        </Box>
      </BasicPopover>
    </>
  );
};

const StyledButton = styled.button`
  border: none;
  background: transparent;
  width: auto;
  height: auto;
`;

export default NotificationSection;
